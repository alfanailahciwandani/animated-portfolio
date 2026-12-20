import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { Contact } from './components/Contact'
import { profile, services } from './content'

afterEach(cleanup)

describe('App', () => {
  it('menampilkan judul utama dan semua layanan', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Website yang hidup, cepat, dan mendatangkan klien. ')
    for (const service of services) {
      expect(screen.getByRole('heading', { name: service.title })).toBeTruthy()
    }
  })

  it('mengarahkan tombol utama ke bagian kontak yang ada', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('link', { name: 'Mulai proyek' }).getAttribute('href')).toBe('#kontak')
    expect(container.querySelector('#kontak')).not.toBeNull()
  })

  it('tombol email memakai alamat dari content', () => {
    render(<App />)
    const link = screen.getByRole('link', { name: 'Kirim email' })
    expect(link.getAttribute('href')).toBe(`mailto:${profile.email}`)
  })

  it('hanya menampilkan tombol WhatsApp kalau nomornya diisi', () => {
    render(<Contact whatsapp="" />)
    expect(screen.queryByRole('link', { name: 'Chat WhatsApp' })).toBeNull()
    cleanup()
    render(<Contact whatsapp="6280000000000" />)
    const link = screen.getByRole('link', { name: 'Chat WhatsApp' })
    expect(link.getAttribute('href')).toBe('https://wa.me/6280000000000')
  })
})
