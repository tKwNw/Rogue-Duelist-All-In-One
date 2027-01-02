do
local Native = _G.Duel
local P = Duel==Native and 0 or 1
local used = false
local function pendulum(c)
    return c:IsType(TYPE_MONSTER) and c:IsType(TYPE_PENDULUM) and c:IsAbleToHand()
end
local e = Effect.GlobalEffect()
e:SetType(EFFECT_TYPE_FIELD|EFFECT_TYPE_CONTINUOUS)
e:SetCode(EVENT_PHASE_START|PHASE_MAIN1)
e:SetCondition(function() return not used and Native.GetTurnPlayer()==P end)
e:SetOperation(function()
    if used then return end
    used = true
    local g = Native.GetMatchingGroup(pendulum,P,LOCATION_DECK,0,nil)
    if #g==0 then return end
    local n = math.min(2,#g)
    Native.Hint(HINT_SELECTMSG,P,HINTMSG_ATOHAND)
    local picked = g:Select(P,n,n,nil)
    Native.SendtoHand(picked,nil,REASON_EFFECT)
    Native.ConfirmCards(1-P,picked)
end)
Native.RegisterEffect(e,P)
end
