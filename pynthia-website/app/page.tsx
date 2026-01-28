import Image from "next/image";
import Link from "next/link";

{/*
  TODO:
  - Reserve Your Spot button for signups
  - use Defy.coop for some content & organizational inspo
  - use Mercury design as a look&feel baseline
  - greenstate.org is a decent mission-focused CU example
  - cleanenergycu.org: climate-focused mission CU
  - also selfhelp.org for an economic empowerment mission CU
*/}

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black overflow-hidden">
      <main className="flex h-full w-full max-w-3xl flex-col items-center gap-4 justify-center px-16 py-4 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold">Technology for achieving your financial dreams.</h1>
        <Link
          href="/banking"
          className="flex w-full flex-1 items-center gap-4 rounded-lg border border-gray-300 p-4 pr-3 text-center transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900 sm:text-left"
        >
          <div className="flex flex-col items-center gap-4 pr-4 sm:items-start">
            <h1 className="max-w-s text-3xl font-semibold leading-8 tracking-tight text-black dark:text-zinc-50">
              Financial Freedom with Pynthia
            </h1>
            <p className="max-w-md text-lg leading-6 text-zinc-600 dark:text-zinc-400">
              This is a description expanding on the above topic.
            </p>
          </div>
          <svg
            className="ml-auto h-6 w-6 flex-shrink-0 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
        <Link
          href="/baas"
          className="flex w-full flex-1 items-center gap-4 rounded-lg border border-gray-300 p-4 pr-3 text-center transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900 sm:text-left"
        >
          <div className="flex flex-col items-center gap-4 pr-4 sm:items-start">
            <h1 className="max-w-s text-3xl font-semibold leading-8 tracking-tight text-black dark:text-zinc-50">
              Banking as a Service
            </h1>
            <p className="max-w-md text-md leading-6 text-zinc-600 dark:text-zinc-400">
              Credit Unions: Sponsor the next generation of fintech startups with our state-of-the-art infrastructure.
            </p>
          </div>
          <svg
            className="ml-auto h-6 w-6 flex-shrink-0 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
        <Link
          href="/card-products"
          className="flex w-full flex-1 items-center gap-4 rounded-lg border border-gray-300 p-4 pr-3 text-center transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900 sm:text-left"
        >
          <div className="flex flex-col items-center gap-4 pr-4 sm:items-start">
            <h1 className="max-w-s text-3xl font-semibold leading-8 tracking-tight text-black dark:text-zinc-50">
              Card Products
            </h1>
            <p className="max-w-md text-lg leading-6 text-zinc-600 dark:text-zinc-400">
              This is a description expanding on the above topic.
            </p>
          </div>
          <svg
            className="ml-auto h-6 w-6 flex-shrink-0 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
        <Link
          href="/unique-innovations"
          className="flex w-full flex-1 items-center gap-4 rounded-lg border border-gray-300 p-4 pr-3 text-center transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900 sm:text-left"
        >
          <div className="flex flex-col items-center gap-4 pr-4 sm:items-start">
            <h1 className="max-w-s text-3xl font-semibold leading-8 tracking-tight text-black dark:text-zinc-50">
              Unique Innovations
            </h1>
            <p className="max-w-md text-lg leading-6 text-zinc-600 dark:text-zinc-400">
              This is a description expanding on the above topic.
            </p>
          </div>
          <svg
            className="ml-auto h-6 w-6 flex-shrink-0 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
        <p>ADD A PART ABOUT NON-PROFIT PARTNERSHIPS & DO-GOODING</p>
        
      </main>
    </div>
  );
}
