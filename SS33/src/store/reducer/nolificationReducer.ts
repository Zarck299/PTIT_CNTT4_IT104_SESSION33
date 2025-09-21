interface NotificationState {
  message: string | null;
}

const initialState: NotificationState = {
  message: null,
};

export const notificationReducer = (
  state = initialState,
  action: any
): NotificationState => {
  switch (action.type) {
    case "SHOW_NOTIFICATION":
      return { message: action.payload };
    case "HIDE_NOTIFICATION":
      return { message: null };
    default:
      return state;
  }
};