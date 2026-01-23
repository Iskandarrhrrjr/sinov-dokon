import rasm from "./assets/photo_2026-01-20_23-09-32.jpg"
export default function Info() {

let user = [
  { name:"iskandar",
    yosh:25,
    manzil:"toshkent",
    img:rasm
  },
  
  { name:"iskandar",
    yosh:25,
    manzil:"toshkent",
    img:rasm
  },
  
  { name:"iskandar",
    yosh:25,
    manzil:"toshkent",
    img:rasm
  },
  
  { name:"iskandar",
    yosh:25,
    manzil:"toshkent",
    img:rasm
  },
  
  { name:"iskandar",
    yosh:25,
    manzil:"toshkent",
    img:rasm
  },
  
]
return(
  <div>
    {user.map((users =>(
      <div>
        <img src={users.img} alt="" />
        <p>{users.name}</p>
        <p>{users.yosh}</p>
        <p>{users.manzil}</p>
      </div>
    )))}
  </div>
)

}
