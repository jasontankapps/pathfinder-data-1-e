import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Gen } from '../types'

export type AccordionState = Gen<string, string>;

interface Updater {
	id: string
	value: string
}

// Define the initial value for the slice state
export const initialState: AccordionState = {};

// Slices contain Redux reducer logic for updating state, and
// generate actions that can be dispatched to trigger those updates.
export const accordionSlice = createSlice({
	name: 'accordion',
	initialState,
	// The `reducers` field lets us define reducers and generate associated actions
	reducers: {
		setOpen: (state, action: PayloadAction<Updater>) => {
			const {id, value} = action.payload;
			const newState = {...state};
			if(value) {
				newState[id] = value;
			} else {
				delete newState[id];
			}
			return newState;
		}
	}
});

// Export the generated action creators for use in components
export const { setOpen } = accordionSlice.actions;

// Export the slice reducer for use in the store configuration
export default accordionSlice.reducer;
