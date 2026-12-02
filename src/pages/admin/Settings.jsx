export default function Settings() {
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-4xl">Settings</h1>
      <p className="text-sm text-stone mt-4 leading-7">
        There is no authentication server on this demo. Opening <code>/admin</code> is enough.
        Studio name, GSTIN, courier and payment credentials would live here in a production desk.
      </p>
      <dl className="mt-8 border border-line bg-cream divide-y divide-line text-sm">
        <div className="flex justify-between p-3">
          <dt>Brand</dt>
          <dd>THREADLAB</dd>
        </div>
        <div className="flex justify-between p-3">
          <dt>Mode</dt>
          <dd>Frontend portfolio</dd>
        </div>
        <div className="flex justify-between p-3">
          <dt>Persistence</dt>
          <dd>Memory only</dd>
        </div>
        <div className="flex justify-between p-3">
          <dt>Payments</dt>
          <dd>Disabled</dd>
        </div>
      </dl>
    </div>
  )
}
