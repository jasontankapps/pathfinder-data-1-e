import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={26} basicObedience={"Build a fire and burn an item or set of items worth at least 50 gp. When the flames have died down, roll among the cinders to extinguish the last bits of fire and grind the ashes into the ground. Each time you perform this obedience, choose either acid, cold, electricity, or fire."} basicBenefit={"Gain a +2 sacred bonus on saving throws against the chosen energy type."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Elemental Arcana (Sp)** ‹spell/produce flame› 3/day, ‹spell/soften earth and stone› 2/day, or ‹spell/call lightning› 1/day",boon2:"**Quake (Sp)** You can cast ‹spell/earthquake› once per day.",boon3:"**Wrath of Nature (Su)** Once per day, you can assume the form of a Gargantuan earth or fire elemental for up to 1 hour. If you choose the form of an ‹monster/earth elemental›, you gain a +10 size bonus to your Strength, a -4 penalty to your Dexterity, a +6 size bonus to your Constitution, and a +8 natural armor bonus. If you choose the form of a ‹monster/fire elemental›, you gain a +8 size bonus to your Dexterity, a +6 size bonus to your Constitution, and a +6 natural armor bonus. This ability is otherwise identical to ‹spell/elemental body IV›."}}} />;
};

export default Info;
