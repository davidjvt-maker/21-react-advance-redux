import { uiActions } from "./ui";
import { cartActions } from "./cart";

export const fetchCartData = () => {
    return async (dispatch) => {
        const fetchData = async () => {
            const response = await fetch("https://react-ebb6a-default-rtdb.firebaseio.com/cart.json");
            if (!response.ok) {
                throw new Error("Failed to fetch cart data!");
            }
            const data = await response.json();
            return data;
        };

        try {
            const cartData = await fetchData();
            dispatch(cartActions.replaceCart({
                items: cartData.items || [],
                totalQuantity: cartData.totalQuantity || 0,
            }));
        } catch (error) {
            dispatch(
                uiActions.showNotification({
                    status: 'error',
                    title: 'Error!',
                    message: 'Failed to fetch cart data!',
                })
            );
        }
    };
};

export const sendCartData = (cart) => {
    return async (dispatch) => {
        dispatch(
            uiActions.showNotification({
                status: 'pending',
                title: 'Sending cart...',
                message: 'Sending cart data!',
            })
        );
        const sendRequest = async () => {
            const response = await fetch("https://react-ebb6a-default-rtdb.firebaseio.com/cart.json", {
                method: "PUT",
                body: JSON.stringify(cart),
            });

            if (!response.ok) {
                throw new Error("Sending cart data failed.");
            }
        };


        try {
            await sendRequest();

        } catch (error) {
            dispatch(
                uiActions.showNotification({
                    status: 'error',
                    title: 'Error!',
                    message: 'Failed to send cart data!',
                })
            );
        }


        dispatch(
            uiActions.showNotification({
                status: 'success',
                title: 'Success!',
                message: 'Cart sent successfully!',
            })
        );

    }

}