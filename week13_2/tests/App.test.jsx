// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../src/App.jsx'

afterEach(cleanup)

function renderRoute(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Connect Portfolio to React Router', () => {
  it('renders the home, about, and projects routes through the shared layout', () => {
    renderRoute('/')
    expect(screen.getByRole('heading', { name: /hello/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()

    cleanup()
    renderRoute('/about')
    expect(screen.getByRole('heading', { name: /curious by nature/i })).toBeInTheDocument()

    cleanup()
    renderRoute('/projects')
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'View project details →' })).toHaveLength(9)
  })

  it('renders dynamic project details and a missing-project state', () => {
    renderRoute('/projects/focus-pulse')
    expect(screen.getByRole('heading', { name: 'Focus Pulse' })).toBeInTheDocument()
    expect(screen.getByText('React', { selector: 'span' })).toBeInTheDocument()

    cleanup()
    renderRoute('/projects/not-a-project')
    expect(screen.getByRole('heading', { name: 'That project could not be found.' })).toBeInTheDocument()
  })

  it('navigates from project pages programmatically and renders unmatched routes', async () => {
    const user = userEvent.setup()
    renderRoute('/projects/not-a-project')

    await user.click(screen.getByRole('button', { name: 'Back to projects' }))
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()

    cleanup()
    renderRoute('/not-a-real-page')
    expect(screen.getByRole('heading', { name: 'This page does not exist.' })).toBeInTheDocument()
  })

  it('filters projects with a query parameter', async () => {
    const user = userEvent.setup()
    renderRoute('/projects')

    await user.type(screen.getByRole('searchbox', { name: 'Filter projects' }), 'React')

    expect(screen.getByText('5 of 9 projects')).toBeInTheDocument()
  })

  it('uses a controlled contact form and logs submission data', async () => {
    const user = userEvent.setup()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    renderRoute('/contact')

    await user.type(screen.getByLabelText('Name'), 'Amina Bello')
    await user.type(screen.getByLabelText('Email'), 'amina@example.com')
    await user.type(screen.getByLabelText('Message'), 'I would like to discuss a project.')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(log).toHaveBeenCalledWith('Portfolio contact submission:', {
      name: 'Amina Bello',
      email: 'amina@example.com',
      message: 'I would like to discuss a project.',
    })
    expect(screen.getByRole('status')).toHaveTextContent('Submission logged')
    log.mockRestore()
  })
})
