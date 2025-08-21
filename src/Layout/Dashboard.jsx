import React from 'react';
import Sidebar from "../components/common/Sidebar.jsx";
import Header from "../components/common/Header.jsx";
import Policy from "../Pages/Policy/Policy.jsx";    
import Newclaim from '../Pages/Claims/Newclaim.jsx';
import Existingclaim from '../Pages/Claims/Existingclaim.jsx';
import Claims from '../Pages/Claims/Claims.jsx';
function layout() {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col p-4">
                <Header />

    
    
                
                {/* Other content can go here */}
            </div>
        </div>
    );
}

export default layout;