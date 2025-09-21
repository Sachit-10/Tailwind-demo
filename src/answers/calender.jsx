import { BiCalendar } from "react-icons/bi";
import { BiLeftArrowAlt } from "react-icons/bi";
import { BiRightArrowAlt } from "react-icons/bi";
import { BiCaretDown } from "react-icons/bi";
import { BiSolidVideo } from "react-icons/bi";

export function Calender () {

  return (
    <div className="flex flex-col w-[800px] h-[400px] bg-white rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center justify-between hover:bg-[#ecf5fc] p-1 rounded-xl">
        <div className="flex items-center">
        <BiCalendar size={20}/>
        <span className="ml-10 mr-3">Monday,27 December 2024</span>
        <BiCaretDown/>
        </div>
        <div className="flex">
        <BiLeftArrowAlt size={20}/>
        <BiRightArrowAlt size={20}/>
        </div>
      </div>

      <div className="flex mt-8 pb-3 border-b-2">
        <div className="border-r-4 border-[#afebe6] pr-4">
          <div className="font-medium">11:30 AM</div>
          <div className="text-[#939393]">11:30 AM</div>
        </div>
        <div className="ml-4">
          <div className="flex items-center">
            <span className="mr-2 text-[#939393]">Live</span>
            <BiSolidVideo color="red" size={20}/>
          </div>
          <div className="font-medium">
            UX Webinar
          </div>
        </div>
      </div>
            <div className="flex mt-2 pb-3 border-b-2">
        <div className="border-r-4 border-[#afebe6] pr-4">
          <div className="font-medium">11:30 AM</div>
          <div className="text-[#939393]">11:30 AM</div>
        </div>
        <div className="ml-4">
          <div className="flex items-center">
            <span className="mr-2 text-[#939393]">Live</span>
            <BiSolidVideo color="red" size={20}/>
          </div>
          <div className="font-medium">
            My First Webinar
          </div>
        </div>
      </div>
            <div className="flex mt-2 pb-3 border-b-2">
        <div className="border-r-4 border-[#afebe6] pr-4">
          <div className="font-medium">11:30 AM</div>
          <div className="text-[#939393]">11:30 AM</div>
        </div>
        <div className="ml-4">
          <div className="flex items-center">
            <span className="mr-2 text-[#939393]">Live</span>
            <BiSolidVideo color="red" size={20}/>
          </div>
          <div className="font-medium">
            Important Webinar
          </div>
        </div>
      </div>
            <div className="flex mt-2 pb-3 border-b-2">
        <div className="border-r-4 border-[#afebe6] pr-4">
          <div className="font-medium">11:30 AM</div>
          <div className="text-[#939393]">11:30 AM</div>
        </div>
        <div className="ml-4">
          <div className="flex items-center">
            <span className="mr-2 text-[#939393]">Live</span>
            <BiSolidVideo color="red" size={20}/>
          </div>
          <div className="font-medium">
            Webinar 1
          </div>
        </div>
      </div>


    </div>
  )
}