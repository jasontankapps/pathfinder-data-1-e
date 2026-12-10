import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={18} basicObedience={"Find or create an area of shadow. While sitting within it, whisper the name of someone you intend to betray or who has betrayed you, and what you wish to do to them."} basicBenefit={"You gain a +4 sacred bonus to AC against attacks whenever you are denied your Dexterity bonus (such as in a surprise round or when paralyzed)."} benefitIcons={["def"]} fey={{simple:{boon1:"**Dark Seeds (Sp)** ‹spell/shadow weapon› 3/day, ‹spell/death knell› 2/day, or ‹spell/deeper darkness› 1/day",icons1:["magic"],boon2:"**Shadow Travel (Sp)** You are one with the shadows, using magic to move easily through the daylight world. You gain the ability to cast ‹spell/shadow step› three times per day, as well as ‹spell/shadow walk› one per day.",icons2:[],boon3:"**Shadow Army (Sp)** Once per day, you can cast ‹spell/shades›",icons3:[]}}} />;
};

export default Info;
