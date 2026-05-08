import axios from "axios";

const FetchTheNotifications = async () => {
    try {
        const response = await axios.get("http://4.224.186.213/evaluation-service/notifications",
            {
                headers: {
                    Token: "Bearer uKaJfm"
                }
            }
        );

        return response.data;
    } catch (error) {
        console.log(error);
        return [];
    }
};

export default FetchTheNotifications;