import useAuthenticatedQuery from "../hooks/useAuthenticated";

const Profile = () => {
  const storageKey = "user";
  const userDataString = localStorage.getItem(storageKey);
  const userData = userDataString ? JSON.parse(userDataString) : null;

  const { data, isLoading } = useAuthenticatedQuery({
    queryKey: ["current-user"],
    url: `/users/me`,
    config: {
      headers: {
        Authorization: `Bearer ${userData?.jwt}`,
      },
    },
  });

  // console.log(data);

  if (isLoading) {
    return (
      <div className="profile relative z-50 bg-white min-h-screen min-w-screen flex items-center justify-center">
        <div className="container px-5">
          <div className="text-black space-y-2.5">
          <div className="">
        <div className="w-32 h-5 bg-gray-200 rounded-full animate-pulse dark:bg-gray-500"></div>
          </div>
          <div>
        <div className="w-32 h-5 bg-gray-200 rounded-full animate-pulse dark:bg-gray-500"></div>
          </div>
          <div className="flex justify-between items-center">
        <div className="w-32 h-5 bg-gray-200 rounded-full animate-pulse dark:bg-gray-500"></div>
        <div className="w-32 h-5 bg-gray-200 rounded-full animate-pulse dark:bg-gray-500"></div>
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile relative z-50 bg-white min-h-screen min-w-screen flex items-center justify-center">
      <div className="container max-w-[700px]">
        <h1 className="text-center text-black mb-10">Your Data</h1>
        <div className="text-black space-y-2.5">
          <div className="">
            <h3>Username : <span className="text-indigo-600">{data?.username}</span></h3>
          </div>
          <div>
            <h3>Email : <span className="text-indigo-600">{data?.email}</span></h3>
          </div>
          <div className="flex justify-between items-center">
            <h3>First Name : <span className="text-indigo-600">{data?.firstname}</span></h3>
            <h3>Last Name : <span className="text-indigo-600">{data?.lastname}</span></h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;