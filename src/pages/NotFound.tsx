const NotFound = () => (
  <div className="theme-pro grid min-h-screen place-items-center px-6 text-center">
    <div>
      <p className="font-label text-sm text-t-muted">404</p>
      <h1 className="mt-2 text-4xl font-semibold">That page doesn't exist.</h1>
      <a href="#/" className="mt-6 inline-block rounded-md bg-t-ink px-5 py-3 text-sm font-semibold text-t-bg">Back to home</a>
    </div>
  </div>
);
export default NotFound;
