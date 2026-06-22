import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";

export default function Page() {
    return (
        <div>
            <NavBarMain/>
            <Image src="https://images.pexels.com/photos/37134992/pexels-photo-37134992.jpeg" alt="cc" width={150} height={150}/>
            <Image src="https://cdn-icons-png.flaticon.com/128/19038/19038224.png" alt="cc" width={150} height={150}/>
            About Page
            </div>
    );  
}