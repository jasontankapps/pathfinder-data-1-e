import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={34} basicObedience={"Build something small and fragile - such as a house of cards, an ice sculpture, or a sand castle - while contemplating the fleeting nature of existence and the inevitability of entropy. Leave your creation to decay at its own pace."} basicBenefit={"You gain a +2 sacred bonus on initiative checks."} benefitIcons={["boost"]} fey={{simple:{boon1:"**Twist Time (Sp)** ‹spell/entropic shield› 3/day, ‹spell/augury› 2/day, or ‹spell/haste› 1/day",icons1:["magic"],boon2:"**Borrowed Memories (Su)** Once per day as a <strong className=\"hl\">standard action</strong>, you can gain the effects of ‹spell/legend lore›, save that the legends are recalled immediately and you gain the most complete level of knowledge (as if the person, place, or thing were at hand, regardless of its actual position). Your recollection of the legend takes the form of a memory borrowed from someone familiar with the subject matter.",icons2:[],boon3:"**Pause (Sp)** You gain the ability to pause time for yourself or one creature you designate within 30 feet once per day. This functions as per ‹spell/time stop› but with a duration of 1 round.",icons3:[]}}} />;
};

export default Info;
