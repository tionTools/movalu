// The part of Google Identity Services (accounts.google.com/gsi/client) the app uses.
declare namespace google.accounts.id {
  interface CredentialResponse {
    credential: string
  }

  function initialize(config: {
    client_id: string
    callback: (response: CredentialResponse) => void
  }): void

  function disableAutoSelect(): void

  function renderButton(
    parent: HTMLElement,
    options: {
      type?: 'standard' | 'icon'
      theme?: 'outline' | 'filled_blue' | 'filled_black'
      size?: 'large' | 'medium' | 'small'
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
      shape?: 'rectangular' | 'pill' | 'circle' | 'square'
      width?: number
    },
  ): void
}
