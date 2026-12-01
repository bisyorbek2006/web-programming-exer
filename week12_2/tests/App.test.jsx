// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'
afterEach(cleanup)

describe('Northstar Tasks', () => {
  it('adds, completes, and deletes tasks', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('New task'), 'Publish project notes')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByText('Publish project notes')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Complete: Publish project notes' }))
    expect(screen.getByRole('button', { name: 'Mark incomplete: Publish project notes' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Delete Publish project notes' }))
    expect(screen.queryByText('Publish project notes')).not.toBeInTheDocument()
  })
})
