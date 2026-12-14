 //Create the central Redux store.

 import{configStore} from '@redux/toolkit';
 import counterReducer from './counterSlice';
 import userReducer from './userSlice';


 export const store = configStore({
    reducer:(
        counter: counterReducer,
        user: userReducer,
    ),
 });