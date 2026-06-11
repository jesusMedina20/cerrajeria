import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the hero headline', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/llave perdida/i)
  })

  it('renders the primary emergency CTA with tel link', () => {
    render(<App />)
    const heroEmergencyLink = screen.getByRole('link', { name: /emergencia.*0412/i })
    expect(heroEmergencyLink).toBeInTheDocument()
    expect(heroEmergencyLink).toHaveAttribute('href', 'tel:+584121234567')
  })

  it('rendert los servicios section', () => {
    render(<App />)
    expect(screen.getByText(/servicios especializados/i)).toBeInTheDocument()
  })

  it('rendert B2B section', () => {
    render(<App />)
    expect(screen.getByText(/inmobiliaria o concesionario/i)).toBeInTheDocument()
  })
})
