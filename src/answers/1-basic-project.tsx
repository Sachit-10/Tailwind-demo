import { Calender } from "./calender";
import { Options } from "./Options";
import ProfileCard from "./PrfileCard";


export function SidebarClass1() {
  return (
    <div className="flex">
      <div className="transition-all duration-1000 delay-1000 md:w-96 w-0 h-screen shadow-2xl">
        <div className="p-8">
          <div className="flex justify-between text-white items-center">
            <div className="flex bg-[#012b58] p-2 rounded-xl">
              Webinar.gg
            </div>
            <div>
            <img src="/logo.png" className="w-10 h-10 rounded-full"></img>
            </div>
          </div>
          <div className="mt-10 cursor-pointer">
            <div className="flex justify-between items-center hover:bg-[#e4e9ed] p-2 rounded-xl font-medium">
              <div>Home</div>
              <div>
                <img src="/Home.png" className="w-7 h-7 rounded-xl"></img>
              </div>
            </div>
            <div className="flex justify-between items-center hover:bg-[#e4e9ed] p-2 rounded-xl font-medium mt-4">
              <div>Webinars</div>
              <div>
                <img src="/Webinar.png" className="w-7 h-7 rounded-xl"></img>
              </div>
            </div>
            <div className="flex justify-between items-center hover:bg-[#e4e9ed] p-2 rounded-xl font-medium mt-4">
              <div>Billing</div>
              <div>
                <img src="/billing.png" className="w-7 h-7 rounded-xl"></img>
              </div>
            </div>
            <div className="flex justify-between items-center hover:bg-[#e4e9ed] p-2 rounded-xl font-medium mt-4">
              <div>User Management</div>
              <div>
                <img src="/user-management.png" className="w-7 h-7 rounded-xl"></img>
              </div>
            </div>
            <div className="flex justify-between items-center hover:bg-[#e4e9ed] p-2 rounded-xl font-medium mt-4">
              <div>Settings</div>
              <div>
                <img src="/settings.png" className="w-7 h-7 rounded-xl"></img>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-screen h-screen relative">
        <img src="/bg.jpg" className="w-full h-40 absolute"></img>
        <div className="grid grid-cols-12 absolute">
        <div className="col-span-4 absolute top-[120px] left-20">
        <ProfileCard/>
        </div>
        <div className="col-span-4 absolute top-[170px] left-[500px]">
          <div className="font-medium">Monday, 27 December</div>
          <div className="font-medium text-2xl mt-4 text-[#0d2550]">Good Morning, Prabhleen</div>
        <div className="mt-8"><Calender/></div>
        </div>
        <div className="col-span-4 absolute top-[400px] left-[1400px]"><Options/></div>
        </div>
      </div>
    </div>
  )
}