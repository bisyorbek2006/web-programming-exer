// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App.jsx'

beforeEach(() => {
  vi.stubGlobal('URL', {
    createObjectURL: vi.fn(() => 'blob:student-photo'),
    revokeObjectURL: vi.fn(),
  })
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

async function completeRequiredFields(user, studentId = '0123456789') {
  await user.type(screen.getByLabelText(/Student name/), 'Jordan Lee')
  await user.type(screen.getByLabelText(/Student ID/), studentId)
  await user.selectOptions(screen.getByLabelText(/Major/), 'Computer Science')
  await user.click(screen.getByRole('radio', { name: 'Year 3' }))
  await user.type(screen.getByLabelText(/^Bio/), 'I enjoy building accessible web apps.')
}

describe('Student Profile Editor', () => {
  it('shows required-field errors and requires exactly 10 ID digits', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Submit Profile' }))
    expect(screen.getByText('Enter the student name.')).toBeInTheDocument()
    expect(screen.getByText('Student ID must contain exactly 10 digits.')).toBeInTheDocument()
    expect(screen.getByText('Choose a major.')).toBeInTheDocument()
    expect(screen.getByText('Choose an academic year.')).toBeInTheDocument()
    expect(screen.getByText('Enter a short bio.')).toBeInTheDocument()
    expect(screen.getByText('Upload a profile photo.')).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(4)

    await completeRequiredFields(user, '123456789')
    await user.click(screen.getByRole('button', { name: 'Submit Profile' }))
    expect(screen.getByText('Student ID must contain exactly 10 digits.')).toBeInTheDocument()

    const studentId = screen.getByLabelText(/Student ID/)
    expect(studentId).toHaveAttribute('maxLength', '10')
    expect(studentId).toHaveAttribute('pattern', '[0-9]{10}')
  })

  it('counts and enforces the 200-character bio limit', () => {
    render(<App />)
    const bio = screen.getByLabelText(/^Bio/)

    fireEvent.change(bio, { target: { value: 'a'.repeat(250) } })

    expect(screen.getByText('200/200')).toBeInTheDocument()
    expect(bio).toHaveValue('a'.repeat(200))
  })

  it('adds skills with Enter and removes them with the remove button', async () => {
    const user = userEvent.setup()
    render(<App />)
    const skillInput = screen.getByLabelText(/^Skills/)

    await user.type(skillInput, 'React{Enter}')
    expect(screen.getAllByText('React')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: 'Remove React' }))
    expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument()
    expect(screen.getByText('No skills added yet.')).toBeInTheDocument()
  })

  it('previews the uploaded photo and all profile details after submission', async () => {
    const user = userEvent.setup()
    render(<App />)
    await completeRequiredFields(user)
    await user.type(screen.getByLabelText(/^Skills/), 'React{Enter}')
    await user.upload(
      screen.getByLabelText(/Profile photo/),
      new File(['image data'], 'profile.png', { type: 'image/png' }),
    )

    await user.click(screen.getByRole('button', { name: 'Submit Profile' }))

    const preview = screen.getByRole('article')
    expect(within(preview).getByText('Jordan Lee')).toBeInTheDocument()
    expect(within(preview).getByText('0123456789')).toBeInTheDocument()
    expect(within(preview).getByText('Computer Science')).toBeInTheDocument()
    expect(within(preview).getByText('Year 3')).toBeInTheDocument()
    expect(within(preview).getByText('I enjoy building accessible web apps.')).toBeInTheDocument()
    expect(within(preview).getByText('React')).toBeInTheDocument()
    expect(within(preview).getByRole('img')).toHaveAttribute('src', 'blob:student-photo')
    expect(screen.getByRole('status')).toHaveTextContent('Your profile has been submitted.')
  })

  it('requires a photo but allows submission without skills', async () => {
    const user = userEvent.setup()
    render(<App />)
    await completeRequiredFields(user)

    await user.click(screen.getByRole('button', { name: 'Submit Profile' }))
    expect(screen.getByText('Upload a profile photo.')).toBeInTheDocument()
    expect(screen.getByLabelText(/^Skills/)).not.toBeRequired()

    await user.upload(
      screen.getByLabelText(/Profile photo/),
      new File(['image data'], 'profile.png', { type: 'image/png' }),
    )
    await user.click(screen.getByRole('button', { name: 'Submit Profile' }))

    expect(screen.getByRole('status')).toHaveTextContent('Your profile has been submitted.')
    expect(screen.getByText('No skills added yet.')).toBeInTheDocument()
  })
})
