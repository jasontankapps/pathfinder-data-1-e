import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={28} basicObedience={"Paint two dots above each ear to represent Magdh's three sets of eyes. Cast leaves, bones, or coins into a bowl of clear water, and attempt to divine meaning from the way they land."} basicBenefit={"You gain a +4 bonus on Intelligence-based skill checks."} benefitIcons={["boost"]} fey={{simple:{boon1:"**Secret Knowledge (Sp)** ‹spell/identify› 3/day, ‹spell/augury› 2/day, or ‹spell/clairaudience/clairvoyance› 1/day",icons1:["magic"],boon2:"**Sight Beyond Time (Su)** You constantly see a few moments down your own line of fate, and thus are never surprised or flat-footed. In addition, you gain a +2 insight bonus to AC and on Reflex saves.",icons2:[],boon3:"**Baleful Revelation (Sp)** You can cast ‹spell/prediction of failure› once per day.",icons3:["magic"]}}} />;
};

export default Info;
