import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={10} basicObedience={"Study the night sky for 30 minutes, making note of the rising and setting of key planets, moons, or stars. Then spend 30 minutes mathematically predicting the course of at least one of these celestial bodies as it would appear the following night or from a different latitude."} basicBenefit={"Gain a +4 bonus on saving throws and to CMD against effects that would forcibly move you from your square."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Cosmic Guide (Sp)** ‹spell/magic stone› 3/day, ‹spell/grace› 2/day, or ‹spell/guiding star› 1/day",icons1:["magic"],boon2:"**Predict the Path (Su)** You can foresee the arc of incoming weapons as though they were planets in orbit. You gain a +2 insight bonus to AC against bludgeoning weapons and effects with the fire descriptor. In addition, you gain DR 5/piercing or slashing.",icons2:[],boon3:"**Meteoric Charge (Sp)** Once per day, you can transform into a blazing meteorite that hurtles through your enemies. This functions as ‹spell/ride the lightning› but deals fire damage and grants you immunity to fire damage.",icons3:[]}}} />;
};

export default Info;
