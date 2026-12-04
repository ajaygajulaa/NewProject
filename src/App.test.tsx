// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

function fill(email: string, password: string) {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } })
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }))
}

test('shows the login form first', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
})

test('any email and password shows the home page welcome', () => {
  render(<App />)
  fill('a@b.co', 'x')
  expect(screen.getByText('Welcome, a@b.co')).toBeTruthy()
})

test('empty email or password does not log in', () => {
  render(<App />)
  fill('', 'x')
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
  fill('a@b.co', '')
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
})

test('log out returns to the login form', () => {
  render(<App />)
  fill('a@b.co', 'x')
  fireEvent.click(screen.getByRole('button', { name: 'Log out' }))
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
})
