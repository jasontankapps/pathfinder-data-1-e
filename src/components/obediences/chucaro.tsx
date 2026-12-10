import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={10} basicObedience={"Drape yourself in gauze and eat hallucinogenic mushrooms or fungi while meditating on the teachings of Chucaro."} basicBenefit={"Gain a +4 sacred bonus on saving throws against poison."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Kaleidoscopic Images (Sp)** ‹spell/color spray› 3/day, ‹spell/hypnotic pattern› 2/day, or ‹spell/gaseous form› 1/day",icons1:["magic"],boon2:"**Wispy Form (Su)** Your body becomes misty when you are under attack, diluting the damage of edged weapons. Though outwardly you appear the same, you gain DR 5/bludgeoning.",icons2:[],boon3:"**Terrible Reverie (Sp)** You can cast ‹spell/weird› once per day.",icons3:["magic"]}}} />;
};

export default Info;
