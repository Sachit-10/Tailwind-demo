
export default function ProfileCard ()  {

  return (
    <div className="flex flex-col items-center w-[350px] h-[450px] bg-white rounded-2xl p-16 shadow-2xl">
        <img src="/logo.png" className="w-40 h-50 rounded-full"></img>
      <div className="mt-10 font-medium text-2xl">Prabhleen Kaur</div>
      <div className="mt-10">prabhleen@gmail.com</div>
      <div>9899233445</div>
      <div>Delhi,India</div>
    </div>
  )
}