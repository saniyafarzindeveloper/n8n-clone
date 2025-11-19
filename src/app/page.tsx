// import React from 'react'

// const Page = () => {
//   return (
//     <div className='text-red-500'>Page</div>
//   )
// }

// export default Page

import { caller } from '@/trpc/server';
export default async function Page() {
  const users = await caller.getUsers();
  return <div>{JSON.stringify(users)}</div>;
}