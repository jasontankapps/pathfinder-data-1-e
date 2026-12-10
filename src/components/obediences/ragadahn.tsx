import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={32} basicObedience={"Use the tooth of an aquatic animal to scratch a spiral into your skin, while letting a drop of your blood diffuse into a body of water or fall into a bowl of clear water."} basicBenefit={"You gain a +4 sacred bonus on saving throws against the spells, spell-like abilities, and supernatural abilities of creatures with the aquatic or water subtype."} benefitIcons={["def"]} fey={{simple:{boon1:"**Water Mastery (Sp)** ‹spell/marid's mastery› 3/day, ‹spell/aboleth's lung› 2/day, or ‹spell/hydraulic torrent› 1/day",icons1:["magic"],boon2:"**At Home in Water (Sp)** You gain a swim speed of 30 feet. If you already have a swim speed, increase it by 10 feet.",icons2:[],boon3:"**Wear the Sea (Sp)** You can cast ‹spell/seamantle› once per day.",icons3:["magic"]}}} />;
};

export default Info;
