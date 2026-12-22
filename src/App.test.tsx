import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { Contact } from './components/Contact'
import { profile, projects } from './content'

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
  window.history.replaceState(null, '', '/')
})
afterEach(cleanup)

describe('App', () => {
  it('menampilkan judul utama dan tautan ke semua karya', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Aku Alfa. Aku bikin website.')
    for (const project of projects) {
      expect(screen.getByRole('link', { name: project.name }).getAttribute('href')).toBe(`/karya/${project.id}`)
    }
  })

  it('pindah ke halaman karya lalu ke detail tanpa memuat ulang', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Karya' }))
    expect(window.location.pathname).toBe('/karya')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Karya')
    fireEvent.click(screen.getByRole('link', { name: /Niuvara/ }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Niuvara')
    expect(document.title).toContain('Niuvara')
  })

  it.each(projects)('halaman $name membuka websitenya di tab baru', (project) => {
    window.history.replaceState(null, '', `/karya/${project.id}`)
    render(<App />)
    const link = screen.getByRole('link', { name: /Buka websitenya/ })
    expect(link.getAttribute('href')).toBe(project.url)
    expect(link.getAttribute('target')).toBe('_blank')
  })

  it('semua gambar karya ada di folder public', () => {
    const files = Object.keys(import.meta.glob('/public/karya/*.webp'))
    for (const p of projects) {
      const names = [`${p.id}-lembar`, `${p.id}-halaman`, `${p.id}-hp`, p.need.image, ...p.features.map((f) => f.image)]
      for (const name of names) expect(files, name).toContain(`/public/karya/${name}.webp`)
    }
  })

  it('alamat yang salah mengarahkan ke daftar karya', () => {
    window.history.replaceState(null, '', '/karya/tidak-ada')
    render(<App />)
    expect(screen.getByRole('link', { name: 'Lihat karya' }).getAttribute('href')).toBe('/karya')
  })

  it('tombol email memakai alamat dari content', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Kirim email' }).getAttribute('href')).toBe(`mailto:${profile.email}`)
  })

  it('hanya menampilkan tombol WhatsApp kalau nomornya diisi', () => {
    render(<Contact whatsapp="" />)
    expect(screen.queryByRole('link', { name: 'Chat WhatsApp' })).toBeNull()
    cleanup()
    render(<Contact whatsapp="6280000000000" />)
    expect(screen.getByRole('link', { name: 'Chat WhatsApp' }).getAttribute('href')).toBe('https://wa.me/6280000000000')
  })
})
