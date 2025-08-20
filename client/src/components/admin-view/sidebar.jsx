import { Fragment } from "react";
import { BadgeCheck, ChartNoAxesCombined, LayoutDashboard, ShoppingBasket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle
  } from "@/components/ui/sheet"
  

// ERROR AND CAUSE : Uncaught SyntaxError: Unexpected token '<' (at index.js?t=1735746635652:91:16)       => adminSidebarMenuItems idha naama config la use pannom adhanala error because config la irukka index file oru js aana idhula naama jsx use pannirukom like fragment lam use panirukom so adhanala tha error instead naama indha same file la use panna porom  instead of importing l;ike this import { adminSidebarMenuItems } from "@/config";
export const adminSidebarMenuItems =[
    {
        id :'dashboard',
        label :'Dashboard',
        path :'/admin/dashboard',
        icon : <LayoutDashboard/>,
    },
    {
        id :'products',
        label :'Products',
        path :'/admin/products',
        icon: <ShoppingBasket/>,
    },
    {
        id :'orders',
        label :'Orders',
        path :'/admin/orders',
        icon :<BadgeCheck/>
    }
];

function MenuItems({setOpen}){
    const navigate = useNavigate();
//   i've created a structure in the config page for this in /config/index
return ( 
<nav className="mt-8  flex-col flex gap-2">
{
    adminSidebarMenuItems.map((menuItem) => ( 
         <div key={ menuItem.id} onClick={()=>{
        navigate(menuItem.path)
    setOpen ? setOpen(false):null
    }}
         className="flex cursor-pointer text-xl items-center gap-2 rounded-md px-3 py-2 text-muted-foreground  hover:bg-muted hover:text-foreground">
 {menuItem.icon}
 {/* className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 font-semibold"        => FOR LAVENDER SHADE CSS */}
 <span>{menuItem.label}</span>
    </div>))
}
</nav>
);
}
function AdminSidebar({open, setOpen}) {

    const navigate = useNavigate();
    return (
<Fragment>

<Sheet open={open} onOpenChange={setOpen}>
    <SheetContent side="left" className="w-64">
        <div  className="flex flex-col h-full">
            <SheetHeader className="border-b">
                <SheetTitle className="flex gap-2 mt-5 mb-5 ">
                <ChartNoAxesCombined size={30} />        
                <h1 className="text-2xl font-extrabold">Admin Panel</h1>
                </SheetTitle>
            </SheetHeader>
            <MenuItems  setOpen={setOpen} />

        </div>
        </SheetContent> </Sheet>

    <aside className="hidden w-64 flex-col border-r bg-background p-6 lg:flex">
        <div onClick={()=>navigate('/admin/dashboard')} className="flex cursor-pointer items-center gap-2">
            <ChartNoAxesCombined size={30} />        
   <h1 className="text-2xl font-extrabold">Admin Panel</h1>
        </div>
        <MenuItems/>
    </aside>
</Fragment>
    );
}
export default AdminSidebar;