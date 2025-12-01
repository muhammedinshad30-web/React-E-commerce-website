import React from "react";
import { Mail} from "lucide-react";
import { useFetch } from "../../contexte/useFetch";

function AdminProfile() {
  const { userData } = useFetch();
  const adminData = userData.filter((item) => item.id === "admin");
  console.log(adminData);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-6">
        {/* Profile Avatar */}
        <div className="flex flex-col items-center text-center">

          {adminData.map((admin) => (
            <React.Fragment key={admin.id}>
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-4xl font-bold">
                {admin.name.charAt(0)}
              </div>

              <h2 className="text-2xl font-semibold mt-4">{admin.name}</h2>
              
              <div className="w-full mt-6 space-y-3 text-left">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail size={20} className="text-blue-600" />
                  <p>{admin.email}</p>
                </div>
              </div>
            </React.Fragment>
          ))}

        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
