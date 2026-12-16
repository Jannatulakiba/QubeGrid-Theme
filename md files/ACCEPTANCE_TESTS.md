# Acceptance tests — mark pass only after actual execution
| ID | Test | Expected |
|---|---|---|
| T01 | Switch all five tabs | Relevant controls; edits remain |
| T02 | Edit name and font | Preview updates immediately |
| T03 | Change primary and secondary colors | Both visibly update scoped storefront styles |
| T04 | Edit logo URL; try broken URL | Correct image or fallback |
| T05 | Add/edit/remove navigation items | Preview matches order/labels/URLs |
| T06 | Toggle announcement | Appears/disappears |
| T07 | Edit all five hero content fields | Text, image, button label and destination reflect values |
| T08 | Disable/re-enable hero | Hidden then restored, values retained |
| T09 | Change product heading, selected IDs and count | Correct selected products, capped count |
| T10 | Empty selection / invalid count | Safe empty state; no crash |
| T11 | Disable/re-enable products | Hidden then restored |
| T12 | Edit footer description, social links, copyright | All visible; links safe |
| T13 | Switch desktop/mobile | Actual responsive layout; no horizontal overflow |
| T14 | Reload with changed theme | Theme recovered from browser storage |
| T15 | Corrupt storage / deny storage | Defaults or safe fallback; no crash |
| T16 | Invalid color/link/image | Safe fallback; no unsafe navigation |
| T17 | Keyboard tab through controls | Labels, visible focus, usable controls |
| T18 | Fresh clone npm ci, lint/typecheck/build | Actual successful output or documented failures |
| T19 | Deployed link in incognito | Working UI, no login needed; repeat key edits |
| T20 | Optional undo/redo/reset if implemented | Correct history, redo invalidation, confirmation as applicable |
