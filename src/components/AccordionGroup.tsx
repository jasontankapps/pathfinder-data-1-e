import { FC, useContext, PropsWithChildren } from 'react';
import { IonAccordionGroup, AccordionGroupCustomEvent } from '@ionic/react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setOpen } from '../store/accordionSlice';
import { IdContext } from './contexts';

interface AccordionGroupProps {
	id: string
}

const AccordionGroup: FC<PropsWithChildren<AccordionGroupProps>> = ({id, children}) => {
	const cId = useContext(IdContext) + id;
	const value = useAppSelector(state => state.accordion[cId] || undefined);
	const dispatch = useAppDispatch();
	const changer = (e: AccordionGroupCustomEvent) => {
		const v = e.detail.value;
		dispatch(setOpen({
			value: v ? String(v) : "",
			id: cId
		}));
	};
	return (
		<IonAccordionGroup expand="inset" onIonChange={changer} value={value}>
			{children}
		</IonAccordionGroup>
	);
};

export default AccordionGroup;
