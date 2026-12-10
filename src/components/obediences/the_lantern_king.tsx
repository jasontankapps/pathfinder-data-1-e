import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={24} basicObedience={"Light a small lantern and tell it a joke or the story of a prank you played on someone - this must be a different joke or story each time."} basicBenefit={"You gain a +4 sacred bonus on saving throws versus illusions."} benefitIcons={["def"]} fey={{simple:{boon1:"**Prankster's Touch (Sp)** ‹spell/disguise self› 3/day, ‹spell/hideous laughter› 2/day, or ‹spell/suggestion› 1/day",icons1:["magic"],boon2:"**Transform Others (Sp)** You can cast ‹spell/polymorph any object› once per day.",icons2:["magic"],boon3:"**Anyone and Anything (Sp)** You can cast ‹spell/shapechange› once per day.",icons3:["magic"]}}} />;
};

export default Info;
