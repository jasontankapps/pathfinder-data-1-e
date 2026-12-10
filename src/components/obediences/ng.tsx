import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={30} basicObedience={"Wear gloves or a veil at all times."} basicBenefit={"As long as you have followed this stricture for the last 24 hours, you gain a +4 sacred bonus on saving throws against effects that damage, drain, or penalize ability scores."} benefitIcons={["def"]} fey={{simple:{boon1:"**Pass Freely (Sp)** ‹spell/expeditious retreat› 3/day, ‹spell/invisibility› 2/day, or ‹spell/blink› 1/day",icons1:["magic"],boon2:"**Planeswalker (Sp)** You gain the ability to cast ‹spell/plane shift› once per day.",icons2:[],boon3:"**Home at the Crossroads (Sp)** Once per day, you can cast ‹spell/maze› - the resulting extradimensional labyrinth takes the form of an endless network of empty roads running through a lonely forest. Conversely, you can also choose to target yourself with this ability, in which case you travel to the same extradimensional crossroads yourself, along with any willing targets within 100 feet, and can stay there indefinitely without needing food or drink. Anyone brought there by this second method can leave the crossroads at any time by willing it, but cannot return without another use of this ability.",icons3:[]}}} />;
};

export default Info;
