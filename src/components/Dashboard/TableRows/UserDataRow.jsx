import { useState } from "react";
import UpdateUserRoleModal from "../../Modal/UpdateUserRoleModal";

const UserDataRow = ({ user, refetch }) => {
  let [isOpen, setIsOpen] = useState(false);
  const closeModal = () => setIsOpen(false);
  return (
    <tr className="border">
      <td className="px-5 py-5 border-b border-gray-200 text-sm">
        <p className=" ">{user?.email}</p>
      </td>
      <td className="px-5 py-5 border-b border-gray-200 text-sm">
        <p className=" ">{user?.role}</p>
      </td>

      <td className="px-5 py-5 border-b border-gray-200 text-sm">
        <span
          onClick={() => setIsOpen(true)}
          className="relative cursor-pointer inline-block px-3 py-1 font-semibold text-green-900 leading-tight"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-pink-500 rounded-full"
          ></span>
          <span className="relative text-white">Update Role</span>
        </span>
        {/* Modal */}
        <UpdateUserRoleModal
          user={user}
          refetch={refetch}
          isOpen={isOpen}
          closeModal={closeModal}
        />
      </td>
    </tr>
  );
};

export default UserDataRow;
