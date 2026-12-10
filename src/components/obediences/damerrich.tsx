import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={11} basicObedience={"Recite all the names you can recall of those who have died by your hand. Mediate upon their faces and the circumstances of their deaths, evaluating your actions in the light of cold law."} basicBenefit={"Gain a +4 sacred bonus to AC against critical hit confirmation rolls."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Dutiful (Sp)** ‹spell/shield of faith› 3/day, ‹spell/death knell› 2/day, or ‹spell/keen edge› 1/day",icons1:["magic"],boon2:"**Severe Strike (Su)** You ignore the first 5 points of creatures' damage reduction when making melee weapon attacks, regardless of the type and composition of your weapon. For example, a creature with DR 10/silver would be treated as having DR 5/silver against your attacks.",icons2:[],boon3:"**Execute (Sp)** You can cast ‹spell/power word kill› once per day.",icons3:["magic"]}}} />;
};

export default Info;
