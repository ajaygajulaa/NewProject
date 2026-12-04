// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

function signIn() {
  fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'ada' } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
}

test('initially shows the login form', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
  expect(screen.getByLabelText('Username')).toBeTruthy()
  expect(screen.getByLabelText('Password')).toBeTruthy()
})

test('empty submit shows an error and stays on login', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  expect(screen.getByRole('alert')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
})

test('signing in shows the starter page and increments the counter', () => {
  render(<App />)
  signIn()
  expect(screen.getByRole('heading', { name: 'React + Vite' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Count: 0' }))
  expect(screen.getByRole('button', { name: 'Count: 1' })).toBeTruthy()
})

test('sign out returns to the login form', () => {
  render(<App />)
  signIn()
  fireEvent.click(screen.getByRole('button', { name: 'Sign out' }))
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeTruthy()
})
