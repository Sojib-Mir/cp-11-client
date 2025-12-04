import { useForm } from "react-hook-form";
import { imageUpload } from "../../utils";
import useAuth from "../../hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { TbFidgetSpinner } from "react-icons/tb";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AddPlantForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    isPending,
    isError,
    mutateAsync,
    reset: mutationReset,
  } = useMutation({
    mutationFn: async (payload) => await axiosSecure.post(`/plants`, payload),
    onSuccess: (data) => {
      console.log(data);
      toast.success("Plant Added Successful!");
      mutationReset();
    },
    onError: (error) => {
      console.log(error);
    },
    onMutate: (payload) => {
      console.log("i will post this data", payload);
    },
    onSettled: (data, error) => {
      console.log("37 Line test=====>", data);
      if (error) console.log(error);
    },
    retry: 3,
  });

  const onSubmit = async (data) => {
    const { name, price, description, quantity, category, image } = data;
    const imageFile = image[0];
    try {
      const imageURL = await imageUpload(imageFile);
      const plantData = {
        image: imageURL,
        name,
        price: Number(price),
        quantity: Number(quantity),
        description,
        category,
        seller: {
          image: user?.photoURL,
          name: user?.displayName,
          email: user?.email,
        },
      };

      await mutateAsync(plantData);
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  if (isPending) return <p>Loading.........</p>;
  if (isError) return <p>ERROR</p>;

  return (
    <div className="w-full md:min-h-[calc(100vh-40px)] flex flex-col justify-center items-center rounded-xl border p-2 my-5 border-amber-400/10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            {/* Name */}
            <div className="space-y-1 text-sm">
              <label htmlFor="name" className="block">
                Name
              </label>
              <input
                className="w-full px-4 py-3border border-lime-300 focus:outline-lime-500 rounded-md border p-2"
                type="text"
                placeholder="Plant Name"
                {...register("name", { required: true })}
              />
              {errors.name?.type === "required" && (
                <p className="text-red-500">Plant Name is Required!</p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1 text-sm">
              <label htmlFor="category" className="block">
                Category
              </label>
              <select
                className="w-full px-4 border-lime-300 focus:outline-lime-500 rounded-md border py-2 bg-black"
                {...register("category", { required: true })}
              >
                <option value="Indoor">Indoor</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Succulent">Succulent</option>
                <option value="Flowering">Flowering</option>
              </select>

              {errors.category?.type === "required" && (
                <p className="text-red-500">Category is Required!</p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1 text-sm">
              <label htmlFor="description" className="block">
                Description
              </label>

              <textarea
                placeholder="Write plant description here..."
                className="block rounded-md focus:lime-300 w-full h-32 px-4 py-3 border border-lime-300 p-2 focus:outline-lime-500 "
                {...register("description", { required: true })}
              ></textarea>
              {errors.description?.type === "required" && (
                <p className="text-red-500">Description is Required!</p>
              )}
            </div>
          </div>

          <div className="space-y-6 flex flex-col">
            {/* Price & Quantity */}
            <div className="flex justify-between gap-2">
              {/* Price */}
              <div className="space-y-1 text-sm">
                <label htmlFor="price" className="block">
                  Price
                </label>
                <input
                  className="w-full px-4 p-2 border border-lime-300 focus:outline-lime-500 rounded-md"
                  type="number"
                  placeholder="Price per unit"
                  {...register("price", { required: true, min: { value: 1 } })}
                />
                {errors.price?.type === "required" && (
                  <p className="text-red-500">Price is Required!</p>
                )}
                {errors.price?.type === "min" && (
                  <p className="text-red-500">Nagetive Value Not Allow!</p>
                )}
              </div>

              {/* Quantity */}
              <div className="space-y-1 text-sm">
                <label htmlFor="quantity" className="block">
                  Quantity
                </label>
                <input
                  className="w-full px-4 border p-2 border-lime-300 focus:outline-lime-500 rounded-md"
                  type="number"
                  placeholder="Available quantity"
                  {...register("quantity", {
                    required: true,
                    min: { value: 1 },
                  })}
                />
                {errors.quantity?.type === "required" && (
                  <p className="text-red-500">Quantity is Required!</p>
                )}
                {errors.quantity?.type === "min" && (
                  <p className="text-red-500">Nagetive Value Not Allow!</p>
                )}
              </div>
            </div>
            {/* Image */}
            <div className=" p-4  w-full  m-auto rounded-lg grow">
              <div className="file_upload px-5 py-3 relative border-4 border-dotted border-lime-300 rounded-lg">
                <div className="flex flex-col w-max mx-auto text-center">
                  <label>
                    <input
                      className="text-sm cursor-pointer w-36 hidden"
                      type="file"
                      accept="image/*"
                      {...register("image", { required: true })}
                    />

                    <div className="border rounded font-semibold cursor-pointer p-1 px-3 hover:bg-lime-500">
                      Upload
                    </div>
                    {errors.image?.type === "required" && (
                      <p className="text-red-500">Image is Required!</p>
                    )}
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full cursor-pointer p-3 mt-5 text-center font-medium transition duration-200 rounded shadow-md bg-pink-700"
            >
              {isPending ? (
                <TbFidgetSpinner className="animate-spin m-auto" />
              ) : (
                "Save & Continue"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPlantForm;
