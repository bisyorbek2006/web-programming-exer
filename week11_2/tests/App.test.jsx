// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'
afterEach(cleanup)

describe('Atlas Directory', () => {
  it('renders member cards and a team count', () => {
    render(<App />)
    expect(screen.getAllByRole('article')).toHaveLength(4)
    expect(screen.getByText('Maya Chen')).toBeInTheDocument()
    expect(screen.getByText('Frontend Engineer')).toBeInTheDocument()
  })
})
