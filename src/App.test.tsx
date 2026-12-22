import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { Contact } from './components/Contact'
import { profile, projects } from './content'
import { LangProvider } from './lib/lang'

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
  window.history.replaceState(null, '', '/')
  localStorage.setItem('lang', 'id')
})
afterEach(cleanup)

describe('App', () => {
  it('menampilkan judul utama dan tautan ke semua karya', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Alfa Nailah Website Developer')
    for (const project of projects) {
      const links = screen.getAllByRole('link', { name: new RegExp(project.name) })
      expect(links).toHaveLength(2)
      for (const link of links) expect(link.getAttribute('href')).toBe(`/karya/${project.id}`)
    }
  })

  it('pindah ke halaman karya lalu ke detail tanpa memuat ulang', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('link', { name: 'Portofolio' })[0])
    expect(window.location.pathname).toBe('/karya')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Portofolio')
    fireEvent.click(screen.getByRole('link', { name: /Niuvara/ }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Niuvara')
    expect(document.title).toContain('Niuvara')
  })

  it.each(projects)('halaman $name membuka websitenya di tab baru', (project) => {
    window.history.replaceState(null, '', `/karya/${project.id}`)
    render(<App />)
    const link = screen.getByRole('link', { name: /Kunjungi website/ })
    expect(link.getAttribute('href')).toBe(project.url.id)
    expect(link.getAttribute('target')).toBe('_blank')
  })

  it('semua gambar karya ada di folder public', () => {
    const files = Object.keys(import.meta.glob('/public/karya/*.webp'))
    for (const p of projects) {
      const names = [`${p.id}-lembar`, `${p.id}-halaman`, `${p.id}-hp`, ...p.features.map((f) => f.image)]
      for (const name of names) expect(files, name).toContain(`/public/karya/${name}.webp`)
    }
  })

  it('alamat yang salah mengarahkan ke daftar karya', () => {
    window.history.replaceState(null, '', '/karya/tidak-ada')
    render(<App />)
    expect(screen.getByRole('link', { name: 'Lihat portofolio' }).getAttribute('href')).toBe('/karya')
  })

  it('tombol email memakai alamat dari content', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Kirim email' }).getAttribute('href')).toBe(`mailto:${profile.email}`)
  })

  it('hanya menampilkan tombol WhatsApp kalau nomornya diisi', () => {
    render(<Contact whatsapp="" />, { wrapper: LangProvider })
    expect(screen.queryByRole('link', { name: 'Hubungi via WhatsApp' })).toBeNull()
    cleanup()
    render(<Contact whatsapp="6280000000000" />, { wrapper: LangProvider })
    expect(screen.getByRole('link', { name: 'Hubungi via WhatsApp' }).getAttribute('href')).toBe('https://wa.me/6280000000000')
  })

  it('mengganti bahasa dan mengingat pilihannya', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Hubungi saya' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByRole('link', { name: 'Contact me' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem('lang')).toBe('en')
  })
})
