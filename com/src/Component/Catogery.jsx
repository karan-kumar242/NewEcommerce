// import { useState } from 'react';
// import MyLayout from './MyLayout';


//  const Catogery = () => {
//   const [category,setCategory]=useState([
//     {
//       tile:"electronic",
//       description:"h",
//       href:"m"
//     },
//      {
//       tile:"electronic",
//     },
//      {
//       tile:"electronic",
//       href:"/"
//     },
//      {
//       tile:"electronic",
//       href:""
//     },
//      {
//       tile:"electronic",
//       href:"/elecctronic"
//     },
//   ])
//   return (
//     <>
//       <MyLayout>
//         <div className='md:p-16 p-8'>
//          <div className='w-10/12 max-auto grid grid-cols-4 gap-6'>
//              {
//             category.map((item,index)=>(
//               <div key={index} className='bg-white shadow-lg flex flex-col p-8 justify-center rounded hover:bg-orange'>
//                 <h3>{item.icon}</h3>
//                 <h1 className='text-3xl font-bold'>{item.title}</h1>
//                 <p>{item.description}</p>
//                 <button>{item.href}</button>

//               </div>
//             ))
//           }
//          </div>
//         </div>
//       </MyLayout>
//     </>
//   )
// }
// export default Catogery
import { useState } from 'react';
import MyLayout from './MyLayout';
import { Link } from "react-router-dom";

const Category = () => {
  const [category, setCategory] = useState([
  {
    title: "Electronic",
    description: "Electronic items",
    href: "/electronic"
  },
  {
    title: "Fashion",
    description: "Clothing items",
    href: "/fashion"
  },
  {
    title: "Mobiles",
    description: "Smartphones",
    href: "/mobile"
  },
  {
    title: "Laptop",
    description: "All laptops",
    href: "/laptop"
  },
  {
    title: "Books",
    description: "Educational & story books",
    href: "/books"
  },
  {
    title: "Home Appliances",
    description: "Daily use appliances",
    href: "/home-appliances"
  },
  {
    title: "Furniture",
    description: "Home & office furniture",
    href: "/furniture"
  },
  {
    title: "Toys",
    description: "Kids toys & games",
    href: "/toys"
  },
  {
    title: "Sports",
    description: "Sports items",
    href: "/sports"
  },
  {
    title: "clothes",
    description: "clothes",
    href: "/clothes"
  }
]);
  return (
    <>
      <MyLayout>
        <div className="container py-5" >
          <div className="row"
           
          >
            {category.map((item, index) => (
              <div 
                key={index} 
                className="col-12 col-sm-6 col-lg-3 mb-4"
                
              >
                <div className="card shadow h-100 text-center p-3 hover-card"
                 style={{
                    backgroundColor: "white",
                    transition: "0.3s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f7cf3c";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "white";
                  }}
                >
                  
                  <h3>📦</h3>
                  <h4 className="fw-bold">{item.title}</h4>
                  <p>{item.description}</p>

                  
                  <Link to={item.href} className="btn btn-primary">
                    Go to {item.title}
                  </Link>

                </div>
              </div>
            ))}
          </div>
        </div>
      </MyLayout>
    </>
  );
};

export default Category;