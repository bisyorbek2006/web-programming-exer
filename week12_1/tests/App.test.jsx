// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'
afterEach(cleanup)

describe('Focus Pulse', () => {
  it('adjusts minutes and records completed sessions', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Increase by 5 minutes' }))
    expect(screen.getByText('30')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Complete session' }))
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText(/Protect the next 25 minutes/)).toBeInTheDocument()
  })
})
