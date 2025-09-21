import { BiSolidCalendar } from "react-icons/bi";
import { BiLinkExternal } from "react-icons/bi";
import { BiVideoRecording } from "react-icons/bi";

export function Options () {

  return (
    <div className="grid grid-cols-2 w-[400px] h-[300px] bg-white rounded-2xl p-10 shadow-2xl">
      <div className="flex flex-col items-center font-medium">
      <div className=" flex w-14 h-14 rounded-xl bg-[#3fdfd0] items-center justify-center">
        <BiSolidCalendar size={30}/>
      </div>
      <span>Schedule a Webinar</span>
      </div>
            <div className="flex flex-col items-center font-medium">
      <div className=" flex w-14 h-14 rounded-xl bg-[#3fdfd0] items-center justify-center">
        <BiLinkExternal size={30}/>
      </div>
      <span>Join a Webinar</span>
      </div>
            <div className="flex flex-col items-center font-medium">
      <div className=" flex w-14 h-14 rounded-xl bg-[#3fdfd0] items-center justify-center">
        <BiVideoRecording size={30}/>
      </div>
      <span>Open Recordings</span>
      </div>
    </div>
  )
}