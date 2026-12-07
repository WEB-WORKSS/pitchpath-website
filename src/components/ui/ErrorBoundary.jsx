import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('Pitchpath UI error', error, info) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="container-x py-24 text-center">
        <h1 className="text-3xl font-semibold">Something went wrong on this page.</h1>
        <p className="lede mt-3">Please reload. If it keeps happening, email <a className="link" href="mailto:hameedah@pitchpath.space">hameedah@pitchpath.space</a>.</p>
        <a href="/" className="link mt-6 inline-block">Back to the home page</a>
      </div>
    )
  }
}
