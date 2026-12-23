import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppPrompt } from './components/AppPrompt'
import { LangProvider } from './lib/lang'

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

const asIphone = () => vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (iPhone)')
const wait = () => act(() => void vi.advanceTimersByTime(3000))

describe('AppPrompt', () => {
  it('menampilkan langkah pasang di iPhone', async () => {
    asIphone()
    render(<AppPrompt />, { wrapper: LangProvider })
    wait()
    await act(async () => void fireEvent.click(screen.getByRole('button', { name: 'Install' })))
    vi.useRealTimers()
    expect(await screen.findByText('Add to Home Screen')).toBeTruthy()
  })

  it('tidak muncul lagi setelah ditutup', () => {
    asIphone()
    render(<AppPrompt />, { wrapper: LangProvider })
    wait()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    cleanup()
    render(<AppPrompt />, { wrapper: LangProvider })
    wait()
    expect(screen.queryByRole('button', { name: 'Install' })).toBeNull()
  })

  it('diam di browser yang tidak bisa memasang', () => {
    render(<AppPrompt />, { wrapper: LangProvider })
    wait()
    expect(screen.queryByRole('button', { name: 'Install' })).toBeNull()
  })
})
