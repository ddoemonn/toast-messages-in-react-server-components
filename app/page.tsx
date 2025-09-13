import { saveBlogPostAction } from './actions';

export default function Page() {
  return (
    <form
      action={saveBlogPostAction}
      className="mx-auto mt-24 rounded border border-gray-200 bg-white px-4 pt-4 pb-6 shadow-lg sm:w-[540px] md:w-[720px]"
    >
      <h1 className="text-center text-2xl font-bold tracking-tight text-gray-900">Toast messages</h1>
      <div className="mt-4">
        <div>
          <label
            htmlFor="title"
            className="text-sm font-semibold tracking-tight text-gray-500"
          >
            Title
          </label>
        </div>

        <div className="mt-1">
          <input
            type="text"
            name="title"
            className="w-full rounded border border-gray-200 px-2 py-1"
          />
        </div>
      </div>

      <div className="mt-4">
        <div>
          <label
            htmlFor="content"
            className="text-sm font-semibold tracking-tight text-gray-500"
          >
            Content
          </label>
        </div>

        <div className="mt-1">
          <textarea
            name="content"
            rows={4}
            className="w-full rounded border border-gray-200 px-2 py-1"
          />
        </div>
      </div>

      <div className="mt-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded bg-black px-3 py-1.5 text-sm font-semibold text-white active:bg-black/60"
        >
          Save
        </button>
      </div>
    </form>
  );
}
