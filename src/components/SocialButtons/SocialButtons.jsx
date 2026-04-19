import Button from "../Button/Button.jsx";
import styles from "./SocialButtons.module.css";

function GoogleIcon() {
  return (
    <svg
      className={styles.brandIcon}
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      className={styles.brandIcon}
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M16.365 1.43c0 1.14-.33 2.27-.93 3.23-.6.96-1.5 1.73-2.54 2.2-.12-.95.05-1.91.48-2.76.43-.85 1.13-1.56 2.01-2.05.12.46.19.93.19 1.4l-.21-.02zm4.63 16.57c-.9 1.31-1.9 2.59-3.3 2.61-1.23.02-1.63-.73-3.05-.73-1.42 0-1.86.71-3.04.75-1.2.04-2.12-1.2-3.02-2.51-1.65-2.39-2.9-6.75-1.21-9.69.84-1.46 2.34-2.39 3.96-2.41 1.2-.02 2.34.77 3.05.77.71 0 2.05-.96 3.46-.82.59.02 2.25.24 3.32 1.82-2.87 1.57-2.41 5.66.48 6.79z"
      />
    </svg>
  );
}

export default function SocialButtons({
  className = "",
  onGoogleClick,
  onAppleClick,
}) {
  return (
    <div className={`${styles.row} ${className}`.trim()}>
      <Button variant="social" type="button" onClick={onGoogleClick}>
        <GoogleIcon />
        Google
      </Button>
      <Button variant="social" type="button" onClick={onAppleClick}>
        <AppleIcon />
        Apple
      </Button>
    </div>
  );
}
