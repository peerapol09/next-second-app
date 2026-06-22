import Image from "next/image";
import bb from '@/assets/images/aa.png'
export default function Page() {
    return (
        <div>
            <Image src={bb} alt="bb" width={150} height={150}/>
            Smartphones Page
            </div>
    );
}