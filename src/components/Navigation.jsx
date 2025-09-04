import React from 'react';

const Navigation = () => {
  return (
    <nav className="absolute top-0 w-full p-4 flex justify-between items-center z-10">
      <div className="flex-1">
        <a 
          href="#" 
          className="text-black text-2xl tracking-tight-custom no-underline"
        >
          Nebulon
        </a>
      </div>
      
      <div className="flex-1 flex justify-center gap-8 md:justify-end">
        <a 
          href="#" 
          className="text-black text-2xl tracking-tight-custom no-underline"
        >
          Catalog
        </a>
        <a 
          href="#" 
          className="text-black text-2xl tracking-tight-custom no-underline"
        >
          Cart
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
