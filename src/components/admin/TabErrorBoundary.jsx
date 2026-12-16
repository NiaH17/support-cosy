import { Component } from 'react'

// If an admin tab crashes, show what went wrong instead of a blank page.
export default class TabErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('Admin tab crashed:', error, info?.componentStack) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-4 text-sm text-red-800">
        <p className="font-semibold mb-1">Something went wrong in this tab</p>
        <p className="text-xs font-mono break-words">{String(this.state.error?.message || this.state.error)}</p>
        <button className="mt-3 text-xs font-semibold underline" onClick={() => this.setState({ error: null })}>Try again</button>
      </div>
    )
  }
}
