function ErrorMessage({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="rounded border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-100">
      {message}
    </div>
  );
}

export default ErrorMessage;
