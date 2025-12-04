import toast from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SellerRequestsDataRow = ({ req, refetch }) => {
  const axiosSecure = useAxiosSecure();

  const handleRoleUpdate = async () => {
    try {
      await axiosSecure.patch("/update-role", {
        email: req?.email,
        role: "seller",
      });
      toast.success("Role Updated!");
      refetch();
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <tr className="border">
      <td className="px-5 py-5 border-b border-gray-200 text-sm">
        <p className=" ">{req?.email}</p>
      </td>

      <td className="px-5 py-5 border-b border-gray-200 text-sm">
        <span
          onClick={handleRoleUpdate}
          className="relative cursor-pointer inline-block px-3 py-1 font-semibold text-green-900 leading-tight"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-pink-500 rounded-full"
          ></span>
          <span className="relative text-white">Make Seller</span>
        </span>
      </td>
    </tr>
  );
};

export default SellerRequestsDataRow;
