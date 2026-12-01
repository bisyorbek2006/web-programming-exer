// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'
afterEach(cleanup)

describe('Fieldnotes Registration', () => {
  it('validates required fields and resets submitted values', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Submit application' }))
    expect(screen.getByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Full name'), 'Amina Bello')
    await user.type(screen.getByLabelText('Email address'), 'amina@example.com')
    await user.selectOptions(screen.getByLabelText('Area of study'), 'React development')
    await user.click(screen.getByRole('radio', { name: 'Some' }))
    await user.type(screen.getByLabelText('A short note'), 'I want to build accessible tools.')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Submit application' }))
    expect(screen.getByRole('status')).toHaveTextContent('Application prepared successfully.')

    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByLabelText('Full name')).toHaveValue('')
  })
})
