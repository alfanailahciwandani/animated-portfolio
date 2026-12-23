import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { profile, projects } from './content'

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
  window.history.replaceState(null, '', '/')
  localStorage.setItem('lang', 'id')
})
afterEach(cleanup)

describe('App', () => {
  it('menampilkan judul utama dan tautan ke semua karya', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Nara Sekar Website Developer')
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

  it.each(projects.filter((p) => p.url))('halaman $name membuka websitenya di tab baru', (project) => {
    window.history.replaceState(null, '', `/karya/${project.id}`)
    render(<App />)
    const link = screen.getByRole('link', { name: /Kunjungi website/ })
    expect(link.getAttribute('href')).toBe(project.url)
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

  it('website yang belum bisa dibuka umum tidak punya tombol kunjungi', () => {
    for (const project of projects.filter((p) => !p.url)) {
      window.history.replaceState(null, '', `/karya/${project.id}`)
      render(<App />)
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(project.name)
      expect(screen.queryByRole('link', { name: /Kunjungi website/ })).toBeNull()
      cleanup()
    }
  })

  it('kontak hanya lewat WhatsApp', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('link', { name: /Hubungi via WhatsApp/ }).getAttribute('href')).toBe(`https://wa.me/${profile.whatsapp}`)
    expect(screen.getByText('+62 812-1660-7839')).toBeTruthy()
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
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
