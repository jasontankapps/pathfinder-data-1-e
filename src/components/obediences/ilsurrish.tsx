import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={8} basicObedience={"Immerse yourself in flowing water, leaving only your mouth or nose above the surface, and whisper prayers as the current whisks you away, praying until you wash ashore."} basicBenefit={"Gain a +4 sacred bonus to CMD and on saving throws against effects that impede movement."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Wanderer's Grace (Sp)** ‹spell/true strike› 3/day, ‹spell/daze monster› 2/day, or ‹spell/gaseous form› 1/day",icons1:["magic"],boon2:"**Wanderer's Bane (Su)** Once per day, you can cause a creature within 30 feet of you to become ‹rule/paralyzed› for 1d4+2 rounds. A target that succeeds at a Will save (DC = 10 + half your HD + your Charisma modifier) is instead ‹misc/dazed› for 1 round.",icons2:[],boon3:"**Formlessness (Su)** Once per day for a number of rounds equal to your Hit Dice, you and your equipment take on a fluid consistency, glowing with an inner cerulean light. You gain DR 20/slashing, and your reach increases by 10 feet. In addition, you gain the ‹umr/compression› universal monster ability and a fly speed of 60 feet (perfect). Finally, for the duration of the effect, you also gain the benefits of a ‹spell/cloak of chaos›.",icons3:[]}}} />;
};

export default Info;
