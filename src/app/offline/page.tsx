export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-bold">You are offline</h1>
      <p className="mt-4 text-lg">
        It seems you're not connected to the internet.
        <br />
        Please check your connection and try again.
        <br />
        Some content might be available offline.
      </p>
    </div>
  );
}
