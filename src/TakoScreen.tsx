import { useCallback, useEffect, useRef, useState } from "react";

/** 输入框上方渐变蒙层高度：设计稿 20pt（390 宽 1× 画布按 20px 实现） */
const INPUT_TOP_GRADIENT_PT = 20;

/** V1.3 全屏态进场：弹层升高 + 顶栏切换 */
const V13_FULLSCREEN_ENTER_MS = 200;
const V13_ENTER_EASE = "cubic-bezier(0.33, 0.86, 0.2, 1)";
/** V1.3 全屏态点击关闭：渐隐回状态 1，不播放 sheet 退场 */
const V13_EXIT_TO_FEED_MS = 150;

/** Sheet 升降（与 V1.3 全屏形变分开配置） */
const SHEET_RISE_MS = 250;
const SHEET_RISE_EASING = "ease-out" as const;

type PanelStage = "sheet" | "fullscreen";

/**
 * 弹层表面 transition：
 * - sheet：仅 `transform` 升起/下落，{@link SHEET_RISE_MS}ms
 * - 全屏（V1.3）：再叠 `height` + 圆角
 */
function getSheetSurfaceTransition(
  suppressMotion: boolean,
  panelOpen: boolean,
  panelStage: PanelStage,
): string {
  if (suppressMotion) return "none";
  const sheetOnly = `transform ${SHEET_RISE_MS}ms ${SHEET_RISE_EASING}`;
  if (!panelOpen || panelStage === "sheet") return sheetOnly;
  return `${sheetOnly}, height ${V13_FULLSCREEN_ENTER_MS}ms ${V13_ENTER_EASE}, border-top-left-radius ${V13_FULLSCREEN_ENTER_MS}ms ${V13_ENTER_EASE}, border-top-right-radius ${V13_FULLSCREEN_ENTER_MS}ms ${V13_ENTER_EASE}`;
}

const imgUnion = "https://www.figma.com/api/mcp/asset/1b701e78-2cb3-455e-9e3d-68d8c6be0e54";
const imgFrame2147225815 = "https://www.figma.com/api/mcp/asset/055e5502-8bcd-4c1a-8a14-bdc5a1154875";
const imgUserAvatar = "https://www.figma.com/api/mcp/asset/868631ac-2ec4-4da2-b1ac-233fe3d4ef9f";
const imgFallback = "https://www.figma.com/api/mcp/asset/9405390f-a2b8-47a6-82de-1586173cdd95";
const imgOval5 = "https://www.figma.com/api/mcp/asset/3f0a9145-82af-4597-8b81-1a23cb179fc7";
const imgFullCover = "https://www.figma.com/api/mcp/asset/9409ebff-4018-4799-b066-bd310406ca35";
const imgPlaceholder = "https://www.figma.com/api/mcp/asset/4f1311b6-354a-4c36-8119-52712a00dd85";
const imgDefaultAvatar = "https://www.figma.com/api/mcp/asset/2ba32fe1-1b9a-46aa-9c88-b27b56dd8b37";
const imgFollowButton = "https://www.figma.com/api/mcp/asset/2beca70e-9d42-4271-b838-ff34b001038a";
const imgLike = "https://www.figma.com/api/mcp/asset/1f59f905-fa5e-4200-841d-1d6441ff7e4d";
const imgComment = "https://www.figma.com/api/mcp/asset/f43f42f2-5cce-4e3d-8b95-c0e635c04add";
const imgIconColorBookmarkShadow = "https://www.figma.com/api/mcp/asset/d6da4d4b-66c3-4cc4-bdd4-fbbb0499e586";
const imgGroup1312319256 = "https://www.figma.com/api/mcp/asset/e29989bf-9456-45fa-b989-be5d9ab3c578";
const imgStartOnMute = "https://www.figma.com/api/mcp/asset/b3251873-e47c-4cd6-9435-e2ace75ccc0f";
const imgSpeakerXMarkFill = "https://www.figma.com/api/mcp/asset/b1c6265d-8b61-44d6-953e-a76422111d35";
const imgCreateIcon = "https://www.figma.com/api/mcp/asset/e6e55067-0ff9-4764-ab76-5f6c82b43aa6";
const imgIconFrame32Pt = "https://www.figma.com/api/mcp/asset/646c333e-6863-4b4f-a073-c1718fe4da37";
const imgIconFrame32Pt1 = "https://www.figma.com/api/mcp/asset/a6ac45bc-ae94-45df-8d3d-5fa8ace0e8d5";
const imgIconFrame32Pt2 = "https://www.figma.com/api/mcp/asset/49984f7a-4b95-4366-9673-9a75bc71a247";
const imgIconFrame32Pt3 = "https://www.figma.com/api/mcp/asset/f156662a-b4ef-4176-984f-d1261194d9e5";
const imgOverlay = "https://www.figma.com/api/mcp/asset/b26bda75-0bf6-47f9-bdb8-df4279da425f";
const imgImage236 = "https://www.figma.com/api/mcp/asset/93870fa2-7f96-4277-94e5-4b48ed4516f7";
const imgImage6346085 = "https://www.figma.com/api/mcp/asset/a90faf31-d2e9-4226-8368-52d9962a6ca6";
const imgVideo = "https://www.figma.com/api/mcp/asset/c0fc8bf1-a268-4ef7-a34a-97dca2be75bf";
const img3 = "https://www.figma.com/api/mcp/asset/41a9243b-8a70-4126-957a-b837a0a40b31";
const img1 = "https://www.figma.com/api/mcp/asset/9ba145db-b0fe-4a46-9d42-6f52b11bb22d";
const imgImage218 = "https://www.figma.com/api/mcp/asset/653e108c-b231-41ae-83fc-5e1c534edac0";
const imgImage219 = "https://www.figma.com/api/mcp/asset/b55da836-cf56-40eb-9e36-eea6866f6f87";
const img2 = "https://www.figma.com/api/mcp/asset/69fe4fe0-9501-4e00-b1fe-757d2b596033";
const imgImage220 = "https://www.figma.com/api/mcp/asset/9ec02191-c51a-4709-9a17-0890d1f0157b";
const imgRectangle346243698 = "https://www.figma.com/api/mcp/asset/e6882f9c-db86-4dd6-acf4-85f06d77cc66";
const imgBottomOverlay = "https://www.figma.com/api/mcp/asset/b5ef2f3f-239c-47e2-b678-bae2985f46a0";
const imgTopOverlay = "https://www.figma.com/api/mcp/asset/0bdad5ce-d912-4dbe-93b5-1cbdf9831df4";
const imgIconFrame24Pt = "https://www.figma.com/api/mcp/asset/f8502afc-ebad-4725-8398-d83e0333c7d3";
const imgIconFrame24Pt1 = "https://www.figma.com/api/mcp/asset/e343b778-c5fd-4c46-9e9a-dfe9ff8b01c7";
const imgMusicNoteSAlt = "https://www.figma.com/api/mcp/asset/b1dda85d-6285-4277-a335-6d65de18c0a0";
const imgUltraInstinctAdamdevito = "https://www.figma.com/api/mcp/asset/f14d7034-5f1b-48e9-b447-7d6563f2c297";
const imgGroup = "https://www.figma.com/api/mcp/asset/d5630f4c-404e-40ef-b018-e4c6785d707b";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/dea403e3-c70e-4c5a-b6a5-38eb812eca0e";
const imgVector = "https://www.figma.com/api/mcp/asset/001dffb0-59ac-434d-825e-1d97dbd91139";
const imgMaskGroup = "https://www.figma.com/api/mcp/asset/e336d445-3268-4933-97ee-e009faad1e21";
const imgGroup2 = "https://www.figma.com/api/mcp/asset/05bae7ea-9b11-4f83-b6c8-ba58e1f48874";
const imgGroup3 = "https://www.figma.com/api/mcp/asset/6db0862a-e380-439b-9bf2-24dffa83e5ce";
const imgVector1 = "https://www.figma.com/api/mcp/asset/ec7cedff-32b9-4e2d-8e41-310abe1218f6";
const imgChevronRightOffset = "https://www.figma.com/api/mcp/asset/1985d05d-e39a-41ec-83b1-911a0d6577f5";
const imgSignal = "https://www.figma.com/api/mcp/asset/0996c88f-0b11-4341-abcd-0f7efcf2dbd0";
const imgConnection = "https://www.figma.com/api/mcp/asset/af999694-95ce-4735-b47a-5d5b1ade0df3";
const imgBattery = "https://www.figma.com/api/mcp/asset/c41482b9-a602-4490-8ee3-dd1068c4fb76";
const imgIconChevronExpandSmall = "https://www.figma.com/api/mcp/asset/5cd88e1f-df63-48d8-b4b1-2f4bd6d7b1db";
const imgXMarkSmall = "https://www.figma.com/api/mcp/asset/7afc2b3d-97e2-4cda-89a1-d00ded98445b";
const imgChevronRight = "https://www.figma.com/api/mcp/asset/ef75e4a2-9e6b-4453-8327-7618c55072cf";
const imgZDeprecatedA971C2Ae39A3IconHeartSmall = "https://www.figma.com/api/mcp/asset/2f0de2b3-f7f1-44af-96a2-c6d211dac1bd";
const imgThumbsUp = "https://www.figma.com/api/mcp/asset/8b976572-ba2e-402d-a6bc-58b74bc7b14b";
const imgThumbsDown = "https://www.figma.com/api/mcp/asset/06362a7b-486f-47ef-8c2f-645b418dc24b";
const imgArrowTurnUpRight = "https://www.figma.com/api/mcp/asset/71822147-097b-4c4e-ab73-5d586b9190f0";
const imgDocOnDoc = "https://www.figma.com/api/mcp/asset/32ae36f2-0448-493c-b653-3b266c0d935d";
const imgSignal1 = "https://www.figma.com/api/mcp/asset/4731d9ce-c0d9-47c3-b4b6-56b32b856b2a";
const imgConnection1 = "https://www.figma.com/api/mcp/asset/14856460-2bc0-4d03-962e-585ffe3480a9";
const imgBattery1 = "https://www.figma.com/api/mcp/asset/18460296-e0eb-4415-ad7a-1a5dcc39d8cb";
const imgVector2 = "https://www.figma.com/api/mcp/asset/a653bf99-50ef-45c7-b2eb-7e8f0b3ddf17";
const imgPenOnPaper = "https://www.figma.com/api/mcp/asset/ffb4ce8a-b89e-4542-9894-297b0e13d5f5";
const imgPlus = "https://www.figma.com/api/mcp/asset/e40e07ef-a824-4db2-855e-7f7721429d85";
const imgMicrophone = "https://www.figma.com/api/mcp/asset/c2c4152d-5f59-4c94-af86-ea896c29444c";
/** Trailing chevron on "See more" (Icon/Chevron_Down tint) — node I6790:73945;15528:154987 */
const imgSeeMoreChevronDown = "https://www.figma.com/api/mcp/asset/56e9f1f3-e681-4471-87e9-99bc03e6ab61";

type SeparatorProps = {
  className?: string;
  position?: "Bottom";
  variant?: "Thin";
};

function Separator({ className, position: _position = "Bottom", variant: _variant = "Thin" }: SeparatorProps) {
  return (
    <div className={className || "content-stretch flex items-center justify-center overflow-clip relative w-[390px]"} data-node-id="4001:7709">
      <div className="border-[var(--ui\/shape\/neutral-3,rgba(0,0,0,0.12))] border-b-[0.5px] border-solid flex-[1_0_0] h-px min-h-px min-w-px" data-node-id="4001:7710" data-name="line" />
    </div>
  );
}

function Group2053139691({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="6532:38455">
      <div className="absolute inset-0 opacity-85 overflow-clip" data-node-id="6532:38458" data-name="Icon/Play_Fill">
        <div className="absolute inset-[8.41%_5.27%_8.41%_19.79%]" data-node-id="I6532:38458;177217:2603" data-name="Union">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
        </div>
      </div>
    </div>
  );
}

function Frame2036082193({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center pr-[6px] relative"} data-node-id="5365:6691">
      <div className="h-[24px] relative shrink-0 w-[8px]" data-node-id="5365:6692">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2147225815} />
      </div>
    </div>
  );
}

type PanelContainerBackgroundProps = {
  className?: string;
  material?: "Flat";
};

function PanelContainerBackground({ className, material: _material = "Flat" }: PanelContainerBackgroundProps) {
  return <div className={className || "bg-[var(--ui\\/sheet\\/flat-1,white)] overflow-clip size-[100px]"} data-node-id="6532:30215" />;
}

function InteractionButtons({ className }: { className?: string }) {
  return (
    <div className={className || "h-[374px] relative w-[44px]"} data-node-id="6749:87807" data-name="Interaction buttons">
      <div className="absolute bottom-[60px] content-stretch flex flex-col gap-[20px] items-center left-0" data-node-id="6749:87808" data-name="interaction">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="6749:87809" data-name="Avatar">
          <div className="col-1 ml-0 mt-0 relative row-1 size-[44px]" data-node-id="6749:87810" data-name="User Avatar">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[44px] top-1/2" data-node-id="6749:87811" data-name="Placeholder">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlaceholder} />
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[44px] top-1/2" data-node-id="6749:87812" data-name="Default Avatar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDefaultAvatar} />
            </div>
            <div className="absolute inset-[-2.27%]">
              <img alt="" className="block max-w-none size-full" height="46" src={imgUserAvatar} width="46" />
            </div>
          </div>
          <div className="col-1 ml-[12px] mt-[34px] relative row-1 size-[20px]" data-node-id="6749:87892" data-name="Follow Button">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFollowButton} />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="6749:87896">
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="6749:87897" data-name="Like">
            <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id="6749:87898" data-name="Z_Deprecated_a971c2ae_39a3_Icon_Color/Like_Shadow">
              <div className="absolute inset-[9.38%_6.25%_10.42%_6.25%]" data-node-id="I6749:87898;1:2103" data-name="like">
                <div className="absolute inset-[-7.79%_-10.71%_-15.58%_-10.71%]">
                  <img alt="" className="block max-w-none size-full" src={imgLike} />
                </div>
              </div>
            </div>
            <p className="font-[family-name:var(--tiktok-text,'TikTok_Text:Medium',sans-serif)] leading-[1.3] not-italic relative shrink-0 text-[12px] text-center text-shadow-[0px_1px_3px_rgba(22,24,35,0.2),0px_1px_1px_rgba(0,0,0,0.2)] text-white tracking-[0.1608px] whitespace-nowrap" data-node-id="6749:87899">
              991K
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="6749:87900" data-name="Cmmt">
            <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id="6749:87901" data-name="Icon_Color/Comment_Shadow">
              <div className="absolute inset-[6.25%_5.04%_6.27%_5.21%]" data-node-id="6749:87902" data-name="comment">
                <div className="absolute inset-[-7.14%_-10.45%_-14.29%_-10.44%]">
                  <img alt="" className="block max-w-none size-full" src={imgComment} />
                </div>
              </div>
            </div>
            <p className="font-[family-name:var(--tiktok-text,'TikTok_Text:Medium',sans-serif)] leading-[1.3] not-italic relative shrink-0 text-[12px] text-center text-shadow-[0px_1px_3px_rgba(22,24,35,0.2),0px_1px_1px_rgba(0,0,0,0.2)] text-white tracking-[0.1608px] whitespace-nowrap" data-node-id="6749:87912">
              3,456
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="6749:87926" data-name="Fav">
            <div className="relative shrink-0 size-[32px]" data-node-id="6749:87927" data-name="Icon_Color/Bookmark_Shadow">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconColorBookmarkShadow} />
            </div>
            <p className="font-[family-name:var(--tiktok-text,'TikTok_Text:Medium',sans-serif)] leading-[1.3] not-italic relative shrink-0 text-[12px] text-center text-shadow-[0px_1px_3px_rgba(22,24,35,0.2),0px_1px_1px_rgba(0,0,0,0.2)] text-white tracking-[0.1608px] whitespace-nowrap" data-node-id="6749:87931">
              1,256
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="6749:87932" data-name="Share">
            <div className="relative shrink-0 size-[32px]" data-node-id="6749:87950" data-name="Feed/share_big">
              <div className="absolute inset-[2.08%_6.25%_2.5%_5.21%]" data-node-id="6749:87952">
                <div className="absolute inset-[-1%_-7.38%_-7.96%_-10.59%]">
                  <img alt="" className="block max-w-none size-full" src={imgGroup1312319256} />
                </div>
              </div>
            </div>
            <p className="font-[family-name:var(--tiktok-text,'TikTok_Text:Medium',sans-serif)] leading-[1.3] not-italic relative shrink-0 text-[12px] text-center text-shadow-[0px_1px_3px_rgba(22,24,35,0.2),0px_1px_1px_rgba(0,0,0,0.2)] text-white tracking-[0.1608px] whitespace-nowrap" data-node-id="6749:87960">
              1,256
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-[2px] size-[40px]" data-node-id="6749:87962" data-name="Music_disk">
        <div className="absolute contents inset-0" data-node-id="6749:87963" data-name="start_on_mute">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStartOnMute} />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-node-id="6749:87965" data-name="Icon/Speaker_X_Mark_Fill_LTR">
            <div className="absolute inset-[9.13%_2.08%_8.46%_6.25%]" data-node-id="I6749:87965;96125:8014" data-name="speaker_x_mark_fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSpeakerXMarkFill} />
            </div>
          </div>
        </div>
        <div className="absolute contents inset-0" data-node-id="6749:87966" data-name="fallback">
          <img alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgFallback} width="40" />
        </div>
        <div className="absolute contents inset-0" data-node-id="6749:87968" data-name="vinyl">
          <img alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgFallback} width="40" />
          <div className="absolute inset-[22.73%]" data-node-id="6749:87970" data-name="Oval 5">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="21.818" src={imgOval5} width="21.818" />
          </div>
        </div>
        <div className="absolute contents inset-0" data-node-id="6749:87971" data-name="full cover">
          <img alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgFullCover} width="40" />
        </div>
      </div>
    </div>
  );
}

function IconColorCreateLight({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[48px]"} data-node-id="6532:19177" data-name="Icon_Color/Create_Light">
      <div className="absolute inset-[20.83%_5.21%]" data-node-id="6532:19178" data-name="create icon">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCreateIcon} />
      </div>
    </div>
  );
}

type AppNavBarProps = {
  className?: string;
  nav?: "Const";
};

function AppNavBar({ className, nav: _nav = "Const" }: AppNavBarProps) {
  return (
    <div className={className || "bg-black h-[49px] overflow-clip relative w-[390px]"} data-node-id="6532:19234">
      <div className="absolute h-[49px] left-[80%] overflow-clip right-0 top-0" data-node-id="6532:19235" data-name="Tab5">
        <p className="absolute font-['TikTok_Text:Medium',sans-serif] leading-[1.3] left-0 not-italic right-0 text-[10px] text-[rgba(255,255,255,0.75)] text-center top-[33px] tracking-[0.2287px]" data-node-id="6532:19236">
          Me
        </p>
        <div className="-translate-x-1/2 absolute left-1/2 size-[32px] top-[2px]" data-node-id="6532:19237" data-name="Icon Frame - 32pt">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFrame32Pt} />
        </div>
      </div>
      <div className="absolute h-[49px] left-[60%] overflow-clip right-[20%] top-0" data-node-id="6532:19240" data-name="Tab4">
        <p className="absolute font-['TikTok_Text:Medium',sans-serif] leading-[1.3] left-0 not-italic right-0 text-[10px] text-[rgba(255,255,255,0.75)] text-center top-[33px] tracking-[0.2287px]" data-node-id="6532:19241">
          Inbox
        </p>
        <div className="-translate-x-1/2 absolute left-1/2 size-[32px] top-[2px]" data-node-id="6532:19242" data-name="Icon Frame - 32pt">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFrame32Pt1} />
        </div>
      </div>
      <div className="absolute h-[49px] left-[40%] overflow-clip right-[40%] top-0" data-node-id="6532:19245" data-name="Tab3">
        <IconColorCreateLight className="-translate-x-1/2 absolute left-[calc(50%-0.5px)] overflow-clip size-[48px] top-0" />
      </div>
      <div className="absolute h-[49px] left-[20%] overflow-clip right-[60%] top-0" data-node-id="6532:19247" data-name="Tab2">
        <p className="absolute font-['TikTok_Text:Medium',sans-serif] leading-[1.3] left-0 not-italic right-0 text-[10px] text-[rgba(255,255,255,0.75)] text-center top-[33px] tracking-[0.2287px]" data-node-id="6532:19248">
          Friends
        </p>
        <div className="-translate-x-1/2 absolute left-1/2 size-[32px] top-[2px]" data-node-id="6532:19249" data-name="Icon Frame - 32pt">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFrame32Pt2} />
        </div>
      </div>
      <div className="absolute h-[49px] left-0 overflow-clip right-[80%] top-0" data-node-id="6532:19252" data-name="Tab1">
        <p className="absolute font-['TikTok_Text:Medium',sans-serif] leading-[1.3] left-0 not-italic right-0 text-[10px] text-center text-white top-[33px] tracking-[0.2287px]" data-node-id="6532:19253">
          Home
        </p>
        <div className="-translate-x-1/2 absolute left-1/2 size-[32px] top-[2px]" data-node-id="6532:19254" data-name="Icon Frame - 32pt">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFrame32Pt3} />
        </div>
      </div>
      <div className="absolute h-px left-0 overflow-clip top-0 w-[390px]" data-node-id="6532:19257" data-name="Line">
        <div className="absolute bg-[rgba(255,255,255,0.2)] h-[0.5px] left-0 right-0 top-0" data-node-id="I6532:19257;17161:1015" data-name="0.5pt" />
      </div>
    </div>
  );
}

type SystemHomeIndicatorProps = {
  className?: string;
  style?: "Light Content";
  width?: "390";
};

function SystemHomeIndicator({
  className,
  style: _style = "Light Content",
  width: _width = "390",
}: SystemHomeIndicatorProps) {
  return (
    <div className={className || "h-[34px] overflow-clip relative w-[390px]"} data-node-id="6532:12526">
      <div className="-translate-x-1/2 absolute bg-white bottom-[8px] h-[5px] left-1/2 rounded-[29px] w-[140px]" data-node-id="6532:12527" data-name="Grabber" />
    </div>
  );
}

export default function TakoScreen() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelStage, setPanelStage] = useState<PanelStage>("sheet");
  const [exitFading, setExitFading] = useState(false);
  /** 从状态 3 退回状态 1 时瞬时复位弹层，避免渐隐后再播 sheet 下滑 */
  const [suppressSheetMotion, setSuppressSheetMotion] = useState(false);
  const sheetScrollRef = useRef<HTMLDivElement>(null);
  const lastTouchYRef = useRef(0);
  const rubberRef = useRef(0);

  const closeFullscreenToFeed = useCallback(() => {
    setExitFading(true);
    window.setTimeout(() => {
      setSuppressSheetMotion(true);
      setPanelOpen(false);
      setPanelStage("sheet");
      setExitFading(false);
      queueMicrotask(() => setSuppressSheetMotion(false));
    }, V13_EXIT_TO_FEED_MS);
  }, []);

  useEffect(() => {
    if (!panelOpen) setPanelStage("sheet");
  }, [panelOpen]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panelStage === "fullscreen") closeFullscreenToFeed();
      else setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen, panelStage, closeFullscreenToFeed]);

  /** 中间正文区 6790:75328：触摸边缘弹性回弹（Web 需自行模拟，非仅靠 CSS） */
  useEffect(() => {
    const el = sheetScrollRef.current;
    if (!el || !panelOpen) return;

    const MAX = 88;
    const gain = 0.55;

    const applyTransform = (ty: number) => {
      if (Math.abs(ty) < 0.5) {
        el.style.transform = "";
        el.style.willChange = "auto";
      } else {
        el.style.willChange = "transform";
        el.style.transform = `translateY(${ty}px)`;
      }
    };

    const snapBack = () => {
      const current = rubberRef.current;
      rubberRef.current = 0;
      if (Math.abs(current) < 0.5) {
        el.style.transition = "";
        el.style.transform = "";
        el.style.willChange = "auto";
        return;
      }
      el.style.willChange = "transform";
      el.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.28, 1)";
      el.style.transform = "translateY(0px)";
      window.setTimeout(() => {
        el.style.transition = "";
        el.style.transform = "";
        el.style.willChange = "auto";
      }, 420);
    };

    const onTouchStart = (e: TouchEvent) => {
      lastTouchYRef.current = e.touches[0].clientY;
      el.style.transition = "none";
    };

    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0].clientY;
      const delta = y - lastTouchYRef.current;
      lastTouchYRef.current = y;

      const st = el.scrollTop;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const inMiddle = st > 0 && st < maxScroll - 1;
      if (inMiddle) {
        if (rubberRef.current !== 0) {
          rubberRef.current = 0;
          applyTransform(0);
        }
        return;
      }

      const atTop = st <= 0;
      const atBottom = st >= maxScroll - 1;

      if (atTop && delta > 0) {
        e.preventDefault();
        rubberRef.current = Math.min(MAX, rubberRef.current + delta * gain);
        applyTransform(rubberRef.current);
        return;
      }
      if (atBottom && delta < 0) {
        e.preventDefault();
        rubberRef.current = Math.max(-MAX, rubberRef.current + delta * gain);
        applyTransform(rubberRef.current);
        return;
      }
      if (atTop && rubberRef.current > 0 && delta < 0) {
        e.preventDefault();
        rubberRef.current = Math.max(0, rubberRef.current + delta * gain);
        applyTransform(rubberRef.current > 0.5 ? rubberRef.current : 0);
        return;
      }
      if (atBottom && rubberRef.current < 0 && delta > 0) {
        e.preventDefault();
        rubberRef.current = Math.min(0, rubberRef.current + delta * gain);
        applyTransform(rubberRef.current < -0.5 ? rubberRef.current : 0);
        return;
      }
    };

    const onTouchEnd = () => snapBack();
    const onTouchCancel = () => snapBack();

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
      rubberRef.current = 0;
      el.style.transition = "";
      el.style.transform = "";
      el.style.willChange = "";
    };
  }, [panelOpen]);

  return (
    <div className="relative h-[844px] w-[390px] overflow-hidden bg-[var(--ui\/text\/1,black)]" data-node-id="6790:70264" data-name="·">
      <div className="absolute inset-[0_0_83px_0]" data-node-id="6790:70265" data-name="Overlay">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[109.12%] left-[-21.03%] max-w-none top-[-6.64%] w-[142.05%]" src={imgOverlay} />
        </div>
        <div className="absolute bottom-0 h-[158px] left-0 right-0" data-node-id="6790:70267" data-name="Bottom-Overlay">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBottomOverlay} />
        </div>
        <div className="absolute flex h-[136px] items-center justify-center left-0 right-0 top-0" style={{ containerType: "size" }}>
          <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="relative size-full" data-node-id="6790:70268" data-name="Top-Overlay">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopOverlay} />
            </div>
          </div>
        </div>
      </div>
      <SystemHomeIndicator className="absolute bottom-0 h-[34px] left-0 overflow-clip right-0" />
      <div className="absolute h-[44px] left-0 overflow-clip top-[47px] w-[390px]" data-node-id="6790:70270" data-name="Home Nav Bar">
        <div className="-translate-y-1/2 absolute left-[16px] size-[24px] top-1/2" data-node-id="I6790:70270;16282:214723" data-name="Icon Frame - 24pt">
          <div className="absolute inset-[0_-2.71%_-6.61%_-2.08%]">
            <img alt="" className="block max-w-none size-full" src={imgIconFrame24Pt} />
          </div>
        </div>
        <div className="-translate-y-1/2 absolute right-[16px] size-[24px] top-1/2" data-node-id="I6790:70270;16282:214726" data-name="Icon Frame - 24pt">
          <div className="absolute inset-[0_-0.22%_-6.47%_0]">
            <img alt="" className="block max-w-none size-full" src={imgIconFrame24Pt1} />
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[16px] items-start justify-center left-[117px] top-[11px]" data-node-id="I6790:70270;16282:214886">
          <p className="font-['TikTok_Text:Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[17px] text-[rgba(255,255,255,0.75)] text-center whitespace-nowrap" data-node-id="I6790:70270;16282:214721">
            Following
          </p>
          <div className="content-stretch flex flex-col gap-[7px] items-center relative shrink-0" data-node-id="I6790:70270;16282:214859">
            <p className="font-['TikTok_Text:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[17px] text-center text-white whitespace-nowrap" data-node-id="I6790:70270;16282:214722">
              For You
            </p>
            <div className="bg-white h-[2px] rounded-[0.5px] shrink-0 w-[24px]" data-node-id="I6790:70270;16282:214729" data-name="indicator" />
          </div>
        </div>
      </div>
      <AppNavBar className="-translate-x-1/2 absolute bg-black h-[49px] left-1/2 overflow-clip top-[761px] w-[390px]" />
      <InteractionButtons className="absolute bottom-[132px] h-[374px] right-[6px] w-[44px]" />
      <div className="absolute bottom-[-336px] content-stretch flex flex-col gap-[12px] items-start justify-end left-[12px]" data-node-id="6790:70273" data-name="Info">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="I6790:70273;4286:62926" data-name="info">
          <div className="content-stretch flex gap-[4px] h-[22px] items-center relative shrink-0" data-node-id="I6790:70273;4286:62937" data-name="Username">
            <p className="font-['TikTok_Display:Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[17px] text-[color:var(--ui\/text\/1-display,#f0f0f0)] whitespace-nowrap" data-node-id="I6790:70273;4286:62938">
              Alvin
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I6790:70273;4286:62940" data-name="Description">
            <div className="h-[36px] relative shrink-0 w-[278px]" data-node-id="I6790:70273;4286:62940;16640:218448" data-name="Des">
              <p className="absolute font-['TikTok_Text:Regular',sans-serif] leading-[1.3] left-0 not-italic right-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 tracking-[0.0607px]" data-node-id="I6790:70273;4286:62940;16640:218449">
                I can discover more of what I like on TikTok and really enjoy watching.
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] h-[18px] items-center relative shrink-0 w-[195px]" data-node-id="I6790:70273;4286:62942" data-name="Music">
            <div className="relative shrink-0 size-[14px]" data-node-id="I6790:70273;4286:62942;16727:221674" data-name="Icon/Music_Note_S_Alt">
              <div className="absolute inset-[6.67%_14.58%_8.33%_8.33%]" data-node-id="I6790:70273;4286:62942;16727:221674;96125:7899" data-name="music_note_s_alt">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMusicNoteSAlt} />
              </div>
            </div>
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I6790:70273;4286:62942;16727:221675">
              <p className="col-1 font-['TikTok_Text:Regular',sans-serif] leading-[1.3] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[177px_18px] ml-0 mt-0 not-italic relative row-1 text-[14px] text-[color:var(--ui\/text\/1-display,#f0f0f0)] tracking-[0.0931px] w-[177px]" data-node-id="I6790:70273;4286:62942;16727:221677" style={{ maskImage: `url('${imgUltraInstinctAdamdevito}')` }}>
                Ultra Instinct - adamdevito
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[344px] size-[36px] top-[282px]" data-node-id="6790:70274">
        <div className="absolute contents inset-[19.44%]" data-node-id="6790:70282" data-name="New Tako - White">
          <div className="absolute contents inset-[19.44%]" data-node-id="6790:70283" data-name="Clip path group">
            <div className="absolute inset-[19.44%_19.44%_19.46%_19.45%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[22px_22px]" data-node-id="6790:70286" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
            </div>
          </div>
          <div className="absolute inset-[42.77%_53.93%_47.71%_36.55%]" data-node-id="6790:70288" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
          </div>
          <div className="absolute inset-[42.77%_38.28%_47.71%_52.2%]" data-node-id="6790:70289" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
          </div>
        </div>
        <div className="absolute left-0 size-[36px] top-0" data-node-id="6790:70299">
          <div className="absolute contents inset-[19.44%]" data-node-id="6790:70307" data-name="New Tako - White">
            <div className="absolute contents inset-[19.44%]" data-node-id="6790:70308" data-name="Clip path group">
              <div className="absolute inset-[19.44%_19.44%_19.46%_19.45%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[22px_22px]" data-node-id="6790:70311" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
            <div className="absolute inset-[42.77%_53.93%_47.71%_36.55%]" data-node-id="6790:70313" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
            </div>
            <div className="absolute inset-[42.77%_38.28%_47.71%_52.2%]" data-node-id="6790:70314" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
            </div>
          </div>
          <div className="absolute left-0 size-[36px] top-0" data-node-id="6790:70319" data-name="Mask group">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[rgba(37,37,37,0.6)] bottom-[83px] content-stretch flex gap-[4px] items-center left-1/2 overflow-clip px-[12px] py-[10px] w-[390px]" data-node-id="6790:70326" data-name="Bottom banner">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[346px]" data-node-id="6790:70327" data-name="Content">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="6790:70329" data-name="New Tako - White">
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="6790:70330" data-name="Clip path group">
              <div className="col-1 h-[13.998px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[14px_14px] ml-0 mt-0 relative row-1 w-[13.999px]" data-node-id="6790:70333" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
            <div className="col-1 ml-[3.92px] mt-[5.34px] relative row-1 size-[2.18px]" data-node-id="6790:70335" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
            </div>
            <div className="col-1 ml-[7.5px] mt-[5.34px] relative row-1 size-[2.18px]" data-node-id="6790:70336" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <p className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.3] not-italic relative shrink-0 text-[13px] text-[color:var(--ui\/image-overlay\/white,white)] w-[326px]" data-node-id="6790:70337">
            Ask · Who is Taylor Swift?
          </p>
        </div>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="6790:70338" data-name="Icon/Chevron_Right_Offset_LTR">
          <div className="absolute inset-[14.13%_3.2%_14.15%_55.03%]" data-node-id="I6790:70338;130646:6698" data-name="chevron_right_offset">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRightOffset} />
          </div>
        </div>
      </div>
      <div className="absolute h-[844px] left-0 top-0 w-[390px]" data-node-id="6790:70339" data-name="image 236">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage236} />
      </div>
      <div className="absolute content-stretch flex flex-col h-[40px] items-start justify-center left-[324px] py-[4px] top-[91px]" data-node-id="6790:73955">
        <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-node-id="6790:73956">
          <div className="relative shrink-0 size-[16px]" data-node-id="6790:73957" data-name="Icon_Bitmap/Tako">
            <div className="-translate-x-1/2 absolute aspect-[192/192] bottom-0 left-1/2 top-0" data-node-id="I6790:73957;304078:1933" data-name="image 6346085">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346085} />
            </div>
          </div>
          <p
            className="relative shrink-0 whitespace-nowrap text-center text-[15px] font-semibold not-italic leading-[1.3] text-[color:var(--ui\/text\/1-display,#202020)] [font-family:var(--tiktok-sans)]"
            data-node-id="6790:73958"
          >
            Tako
          </p>
        </div>
      </div>
      <div
        className="absolute left-[142px] top-[406px] flex h-[32px] w-[106px] items-center justify-center"
        data-node-id="6790:73945"
        data-name="Button"
      >
        <button
          type="button"
          className="relative flex size-full isolate items-center justify-center bg-transparent px-[12px] py-[7px]"
          onClick={() => {
            setPanelStage("sheet");
            setPanelOpen(true);
          }}
        >
          <div className="relative z-[1] flex shrink-0 items-center justify-center gap-[4px] overflow-clip">
            <p className="relative shrink-0 whitespace-nowrap text-center text-[14px] font-semibold not-italic leading-[1.3] text-[color:var(--ui\/text\/1,black)] [font-family:var(--tiktok-sans)]">
              See more
            </p>
            <div className="relative shrink-0 size-[14px] overflow-clip" data-name="Trailing Icon">
              <div className="absolute inset-[30.81%_14.14%_27.42%_14.14%]">
                <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgSeeMoreChevronDown} />
              </div>
            </div>
          </div>
        </button>
      </div>
      <div className="absolute left-0 right-0 top-0 z-[120] h-[47px] overflow-clip" data-node-id="6790:70340" data-name="System Status Bar">
        <p className="-translate-x-1/2 absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[normal] left-[64px] text-[17px] text-black text-center top-[calc(50%-7.5px)] tracking-[-0.34px] w-[58px]" data-node-id="I6790:70340;4715:1825" style={{ fontVariationSettings: "'wdth' 100" }}>
          8:00
        </p>
        <div className="-translate-y-1/2 absolute h-[12.798px] right-[84.7px] top-[calc(50%+2.1px)] w-[21.298px]" data-node-id="I6790:70340;4715:1826" data-name="Signal">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSignal} />
        </div>
        <div className="-translate-y-1/2 absolute h-[13px] right-[60.32px] top-[calc(50%+2px)] w-[17.68px]" data-node-id="I6790:70340;4715:1832" data-name="Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgConnection} />
        </div>
        <div className="-translate-y-1/2 absolute h-[14px] right-[25.57px] top-[calc(50%+2.5px)] w-[29.432px]" data-node-id="I6790:70340;4715:1837" data-name="Battery">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
        </div>
      </div>
      {/* 蒙层与 sheet 同频；V1.3 全屏退场仅 exitFading 时整层渐隐，勿用外层 opacity 打断弹层升起 */}
      <div
        className={`absolute inset-0 z-[100] ${
          exitFading
            ? "pointer-events-none opacity-0 transition-opacity duration-150 ease-out"
            : panelOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-100"
        }`}
        data-name="Tako sheet"
      >
        {/* 蒙层：与 sheet 升起同频，仅 sheet 态显示 */}
        <div
          className={`absolute inset-0 bg-black ${
            panelOpen && panelStage === "sheet" ? "opacity-[0.25]" : "opacity-0"
          }`}
          style={{ transition: `opacity ${SHEET_RISE_MS}ms ${SHEET_RISE_EASING}` }}
          data-node-id="6790:73961"
          aria-hidden
          onClick={() => panelStage === "sheet" && setPanelOpen(false)}
        />
        {/* 白底弹层：sheet 仅 translate；V1.3 全屏再叠 height/圆角 */}
        <div
          className={`absolute bottom-0 left-0 flex w-[390px] flex-col overflow-hidden bg-white ${
            !panelOpen ? "translate-y-full" : "translate-y-0"
          }`}
          data-node-id="6790:74569"
          style={{
            height:
              !panelOpen || panelStage === "sheet"
                ? 748
                : 844,
            borderTopLeftRadius: !panelOpen || panelStage === "sheet" ? 12 : 0,
            borderTopRightRadius: !panelOpen || panelStage === "sheet" ? 12 : 0,
            transition: getSheetSurfaceTransition(suppressSheetMotion, panelOpen, panelStage),
          }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-hidden={!panelOpen}
        >
          <PanelContainerBackground className="absolute bg-[var(--ui\/sheet\/flat-1,white)] inset-0" />
          <div
            className="relative z-10 w-full shrink-0 overflow-hidden"
            style={{
              height: panelStage === "fullscreen" ? 99 : 52,
              transition: `height ${V13_FULLSCREEN_ENTER_MS}ms ${V13_ENTER_EASE}`,
            }}
          >
            <div
              className={`absolute left-0 right-0 top-0 flex h-[52px] flex-col items-center bg-white transition-opacity duration-200 ease-[cubic-bezier(0.33,0.86,0.2,1)] ${
                panelStage === "sheet" ? "z-[2] opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
              data-node-id="6790:74572"
              data-name="_Panel Navigation Bar"
            >
              <div className="content-stretch flex w-full flex-col items-start bg-white" data-node-id="6790:74573" data-name="Navigation Bar">
                <div className="absolute inset-0 overflow-clip" data-node-id="6790:70354" data-name="Background">
                  <Separator className="absolute bottom-0 left-0 right-0 flex items-center justify-center overflow-clip" />
                </div>
                <div className="content-stretch relative flex h-[52px] w-full items-center justify-center px-[6px] py-[4px]" data-node-id="6790:70355" data-name="Nav Bar Area">
                  <button
                    type="button"
                    className="content-stretch flex items-start"
                    data-node-id="6790:74576"
                    data-name="Leading"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPanelStage("fullscreen");
                    }}
                  >
                    <div className="content-stretch flex items-start p-[10px]" data-node-id="6790:70357" data-name="Leading">
                      <div className="relative shrink-0 size-[24px]" data-node-id="6790:70358" data-name="Icon/Chevron_Expand_Small">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronExpandSmall} />
                      </div>
                    </div>
                  </button>
                  <div className="min-h-px min-w-px flex-[1_0_0]" data-node-id="6790:70361" data-name="Air" />
                  <div className="content-stretch flex flex-col items-start justify-center" data-node-id="6790:70362" data-name="Trailing">
                    <button
                      type="button"
                      className="content-stretch flex h-[44px] items-center justify-center p-[10px]"
                      data-node-id="6790:70363"
                      data-name="Trailing"
                      onClick={() => setPanelOpen(false)}
                    >
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="6790:70364" data-name="Icon/X_Mark_Small">
                        <div className="absolute inset-[24.34%_24.35%_24.35%_24.35%]" data-node-id="I6790:70364;173996:3151" data-name="x_mark_small">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgXMarkSmall} />
                        </div>
                      </div>
                    </button>
                  </div>
                  <div className="-translate-y-1/2 absolute content-stretch flex flex-col h-[44px] items-center justify-center left-[88px] right-[88px] top-1/2" data-node-id="6790:70365" data-name="Title Area">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="6790:70366">
                      <div className="relative shrink-0 size-[24px]" data-node-id="6790:70367" data-name="Icon_Bitmap/Tako">
                        <div className="-translate-x-1/2 absolute aspect-[192/192] bottom-0 left-1/2 top-0" data-node-id="I6790:70367;304078:1933" data-name="image 6346085">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346085} />
                        </div>
                      </div>
                      <div
                        className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap text-[17px] font-bold text-[color:var(--ui\/text\/1,black)] [font-family:var(--tiktok-text)]"
                        data-node-id="6790:74588"
                      >
                        <p className="leading-[1.3]">TikTok Tako</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`absolute left-0 right-0 top-0 flex w-full flex-col bg-white transition-opacity duration-200 ease-[cubic-bezier(0.33,0.86,0.2,1)] ${
                panelStage === "fullscreen" ? "z-[2] h-[99px] opacity-100" : "pointer-events-none z-0 h-[99px] opacity-0"
              }`}
              data-node-id="6790:71872"
              data-name="Tako Header"
            >
              <div className="relative flex h-full w-full flex-col pt-[47px]">
                <div className="relative h-[52px] w-full shrink-0">
                  <div className="absolute inset-0 overflow-clip" data-node-id="6790:71874" data-name="_Nav Bar Background">
                    <div className="absolute inset-0 bg-[var(--ui\/page\/flat-1,white)]" data-node-id="I6790:71874;214667:141916" data-name="Background Color" />
                    <Separator className="absolute bottom-0 left-0 right-0 flex items-center justify-center overflow-clip" />
                  </div>
                  <div className="relative z-[1] flex h-full w-full shrink-0 items-center justify-between px-[8px] py-[4px]" data-name="Nav Bar Area fullscreen">
                    <button
                      type="button"
                      className="flex h-[44px] shrink-0 items-center justify-center overflow-clip px-2 py-[10px]"
                      data-node-id="6790:71878"
                      data-name="Item"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeFullscreenToFeed();
                      }}
                    >
                      <div className="relative size-[24px] shrink-0">
                        <div className="absolute inset-[24.34%_24.35%_24.35%_24.35%]" data-name="x_mark_small">
                          <img alt="" className="absolute inset-0 size-full max-w-none" src={imgXMarkSmall} />
                        </div>
                      </div>
                    </button>
                    <div className="-translate-x-1/2 absolute left-1/2 flex items-center gap-2">
                      <div className="relative size-[32px] shrink-0" data-node-id="6790:71880" data-name="Icon_Bitmap/Tako">
                        <div className="-translate-x-1/2 absolute aspect-[192/192] bottom-0 left-1/2 top-0" data-node-id="I6790:71880;304078:1933" data-name="image 6346085">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346085} />
                        </div>
                      </div>
                      <div
                        className="flex flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-[17px] font-bold not-italic leading-[0] text-[color:var(--ui\/text\/1,black)] [font-family:var(--tiktok-text)]"
                        data-node-id="6790:71884"
                      >
                        <p className="leading-[1.3]">TikTok Tako</p>
                      </div>
                    </div>
                    <div className="content-stretch flex shrink-0 items-center" data-node-id="6790:71886" data-name="_Nav End/Align Start">
                      <div className="content-stretch flex h-[44px] items-center overflow-clip px-2 py-[10px]">
                        <div className="relative size-[24px] shrink-0">
                          <div className="absolute inset-[4.06%_9.25%_8.54%_4.11%]">
                            <img alt="" className="absolute inset-0 max-w-none size-full" src={imgVector2} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[44px] items-center overflow-clip px-2 py-[10px]">
                        <div className="relative size-[24px] shrink-0 overflow-clip">
                          <div className="absolute inset-[8.33%]">
                            <img alt="" className="absolute inset-0 max-w-none size-full" src={imgPenOnPaper} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[44px] items-center overflow-clip px-2 py-[10px]">
                        <div className="flex size-[24px] flex-col items-center justify-center gap-[3px]">
                          <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                          <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                          <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <div
          ref={sheetScrollRef}
          className="relative z-[1] flex min-h-0 w-full flex-1 touch-pan-y flex-col items-center overflow-x-hidden overflow-y-auto overscroll-y-auto pt-[12px] [-webkit-overflow-scrolling:touch]"
          data-node-id="6790:75328"
          data-name="word"
        >
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[358px]" data-node-id="6790:70370">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="6790:70371">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="6790:70372" data-name="Container">
                <p className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.3] not-italic relative shrink-0 text-[14px] text-[color:var(--ui\/text\/3,rgba(0,0,0,0.48))] whitespace-nowrap" data-node-id="6790:70373">
                  Searched 86 sources
                </p>
                <div className="overflow-clip relative shrink-0 size-[12px]" data-node-id="6790:70374" data-name="Icon">
                  <div className="absolute inset-[14.14%_27.42%_14.14%_30.8%]" data-node-id="I6790:70374;130646:6703" data-name="chevron_right">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="6790:70376">
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="6790:70377">
                  <div className="h-[120px] relative shrink-0 w-full" data-node-id="6790:70378">
                    <p className="absolute left-0 top-0 w-[358px] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70379">
                      <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{`Penguins live almost exclusively `}</span>
                      <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">in the Southern Hemisphere</span>
                      <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">
                        . While many people associate them with Antarctica, penguins can be found on every continent in the Southern Hemisphere, including various islands and coastlines.
                      </span>
                    </p>
                    <div className="absolute bg-[var(--ui\/shape\/info-4,rgba(0,117,220,0.1))] h-[23px] left-0 top-[25px] w-[95px]" data-node-id="6790:70380" data-name="highlight 2" />
                    <div className="absolute bg-[var(--ui\/shape\/info-4,rgba(0,117,220,0.1))] h-[23px] left-[236px] top-px w-[121px]" data-node-id="6790:70381" data-name="highlight 1" />
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="6790:70382">
                    <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full" data-node-id="6790:70383" data-name="Item_list">
                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="6790:70384">
                        <Frame2036082193 className="content-stretch flex items-center pr-[6px] relative shrink-0" />
                        <p className="relative min-h-px min-w-px flex-[1_0_0] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70386">
                          <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{`Antarctica: `}</span>
                          <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">
                            This continent is home to the largest penguin populations, though only two species, the Emperor and Adélie penguins, live there year-round. Other species, like Chinstrap and Gentoo penguins, also breed on the Antarctic Peninsula and nearby islands.
                          </span>
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="6790:70387">
                        <Frame2036082193 className="content-stretch flex items-center pr-[6px] relative shrink-0" />
                        <p className="relative min-h-px min-w-px flex-[1_0_0] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70389">
                          <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">Sub-Antarctic Islands:</span>
                          <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{` South Georgia hosts massive King penguin colonies (over 100,000 breeding pairs) alongside Macaroni and Chinstrap penguins.`}</span>
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="6790:70390">
                        <Frame2036082193 className="content-stretch flex items-center pr-[6px] relative shrink-0" />
                        <p className="relative min-h-px min-w-px flex-[1_0_0] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70392">
                          <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{`Australia and New Zealand: `}</span>
                          <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{`These countries are home to several species, including the Little Penguin (also known as the Fairy Penguin), the world's smallest penguin.`}</span>
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="6790:70393">
                        <Frame2036082193 className="content-stretch flex items-center pr-[6px] relative shrink-0" />
                        <p className="relative min-h-px min-w-px flex-[1_0_0] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70395">
                          <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{`South America: `}</span>
                          <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">
                            Species like the Magellanic and Humboldt penguins can be found along the coasts of Chile, Argentina, and Peru.
                          </span>
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="6790:70396">
                        <Frame2036082193 className="content-stretch flex items-center pr-[6px] relative shrink-0" />
                        <p className="relative min-h-px min-w-px flex-[1_0_0] text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70398">
                          <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">Africa:</span>
                          <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{` The African Penguin lives along the coast of South Africa and Namibia.`}</span>
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[6px] items-center py-[4px] relative shrink-0" data-node-id="6790:70399">
                        <div className="border-[0.5px] border-[var(--ui\/shape\/neutral-2,rgba(0,0,0,0.17))] border-solid h-[182px] overflow-clip relative rounded-[12px] shrink-0 w-[136px]" data-node-id="6790:70400" data-name="Video">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgVideo} />
                          <div className="absolute h-[182px] left-[-0.5px] top-[-0.5px] w-[136px]" data-node-id="6790:70401" data-name="泰勒3">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img alt="" className="absolute h-[123.63%] left-[-11.31%] max-w-none top-[-0.55%] w-[124.08%]" src={img3} />
                            </div>
                          </div>
                          <div className="absolute h-[183px] left-[-0.5px] overflow-clip rounded-[8px] top-[-1.5px] w-[136px]" data-node-id="6790:70402" data-name="泰勒1">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={img1} />
                            <div className="absolute h-[296px] left-0 top-[-42px] w-[137px]" data-node-id="6790:70403" data-name="image 218">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage218} />
                            </div>
                          </div>
                          <div className="absolute h-[64px] left-[-0.5px] top-[117.5px] w-[136px]" data-node-id="6790:70414">
                            <div className="absolute bg-gradient-to-b bottom-0 from-[rgba(0,0,0,0)] h-[64px] left-0 right-0 rounded-bl-[8px] rounded-br-[8px] to-[rgba(0,0,0,0.3)]" data-node-id="6790:70415" data-name="Video Component/Mask" />
                            <div className="absolute bottom-[8px] content-stretch flex gap-[4px] h-[20px] items-center left-[8px]" data-node-id="6790:70416" data-name="user & likes">
                              <div className="content-stretch flex gap-[2px] h-[20px] items-center justify-center relative shadow-[0px_2px_12px_0px_rgba(0,0,0,0.12)] shrink-0" data-node-id="6790:70423" data-name="likes">
                                <div className="content-stretch flex gap-px items-center relative shrink-0" data-node-id="6790:70425" data-name="Like">
                                  <div className="relative shrink-0 size-[18px]" data-node-id="6790:70426" data-name="Z_Deprecated_a971c2ae_39a3_Icon/Heart_Small">
                                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgZDeprecatedA971C2Ae39A3IconHeartSmall} />
                                  </div>
                                  <div className="flex flex-col font-semibold [font-family:var(--tiktok-sans)] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--ui\/image-overlay\/white,white)] whitespace-nowrap" data-node-id="6790:70428">
                                    <p className="leading-[1.3]">7.3K</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Group2053139691 className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[28px] top-1/2" />
                        </div>
                        <div className="border-[0.5px] border-[var(--ui\/shape\/neutral-2,rgba(0,0,0,0.17))] border-solid h-[182px] overflow-clip relative rounded-[12px] shrink-0 w-[136px]" data-node-id="6790:70435" data-name="Video">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgVideo} />
                          <div className="absolute h-[182px] left-[-0.5px] top-[-0.5px] w-[136px]" data-node-id="6790:70436" data-name="泰勒3">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img alt="" className="absolute h-[123.63%] left-[-11.31%] max-w-none top-[-0.55%] w-[124.08%]" src={img3} />
                            </div>
                          </div>
                          <div className="absolute h-[183px] left-[-0.5px] overflow-clip rounded-[8px] top-[-1.5px] w-[136px]" data-node-id="6790:70437" data-name="泰勒1">
                            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
                              <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={img1} />
                              <div className="absolute inset-0 overflow-hidden rounded-[8px]">
                                <img alt="" className="absolute h-[123.63%] left-[-11.31%] max-w-none top-[-0.55%] w-[124.08%]" src={img3} />
                              </div>
                            </div>
                            <div className="absolute h-[317px] left-0 top-[-67px] w-[146px]" data-node-id="6790:70438" data-name="image 219">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage219} />
                            </div>
                          </div>
                          <div className="absolute h-[64px] left-[-0.5px] top-[117.5px] w-[136px]" data-node-id="6790:70449">
                            <div className="absolute bg-gradient-to-b bottom-0 from-[rgba(0,0,0,0)] h-[64px] left-0 right-0 rounded-bl-[8px] rounded-br-[8px] to-[rgba(0,0,0,0.3)]" data-node-id="6790:70450" data-name="Video Component/Mask" />
                            <div className="absolute bottom-[8px] content-stretch flex gap-[4px] h-[20px] items-center left-[8px]" data-node-id="6790:70451" data-name="user & likes">
                              <div className="content-stretch flex gap-[2px] h-[20px] items-center justify-center relative shadow-[0px_2px_12px_0px_rgba(0,0,0,0.12)] shrink-0" data-node-id="6790:70458" data-name="likes">
                                <div className="content-stretch flex gap-px items-center relative shrink-0" data-node-id="6790:70460" data-name="Like">
                                  <div className="relative shrink-0 size-[18px]" data-node-id="6790:70461" data-name="Z_Deprecated_a971c2ae_39a3_Icon/Heart_Small">
                                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgZDeprecatedA971C2Ae39A3IconHeartSmall} />
                                  </div>
                                  <div className="flex flex-col font-semibold [font-family:var(--tiktok-sans)] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--ui\/image-overlay\/white,white)] whitespace-nowrap" data-node-id="6790:70463">
                                    <p className="leading-[1.3]">7.3K</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Group2053139691 className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[28px] top-1/2" />
                        </div>
                        <div className="border-[0.5px] border-[var(--ui\/shape\/neutral-2,rgba(0,0,0,0.17))] border-solid h-[182px] overflow-clip relative rounded-[12px] shrink-0 w-[136px]" data-node-id="6790:70470" data-name="Video">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgVideo} />
                          <div className="absolute h-[182px] left-[-0.5px] top-[-0.5px] w-[136px]" data-node-id="6790:70471" data-name="泰勒3">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img alt="" className="absolute h-[123.63%] left-[-11.31%] max-w-none top-[-0.55%] w-[124.08%]" src={img3} />
                            </div>
                          </div>
                          <div className="absolute h-[183px] left-[-0.5px] overflow-clip rounded-[8px] top-[-1.5px] w-[136px]" data-node-id="6790:70472" data-name="泰勒1">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={img2} />
                            <div className="absolute h-[366px] left-[-21px] top-[-70px] w-[168.824px]" data-node-id="6790:70473" data-name="image 220">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage220} />
                            </div>
                          </div>
                          <div className="absolute h-[64px] left-[-0.5px] top-[117.5px] w-[136px]" data-node-id="6790:70484">
                            <div className="absolute bg-gradient-to-b bottom-0 from-[rgba(0,0,0,0)] h-[64px] left-0 right-0 rounded-bl-[8px] rounded-br-[8px] to-[rgba(0,0,0,0.3)]" data-node-id="6790:70485" data-name="Video Component/Mask" />
                            <div className="absolute bottom-[8px] content-stretch flex gap-[4px] h-[20px] items-center left-[8px]" data-node-id="6790:70486" data-name="user & likes">
                              <div className="content-stretch flex gap-[2px] h-[20px] items-center justify-center relative shadow-[0px_2px_12px_0px_rgba(0,0,0,0.12)] shrink-0" data-node-id="6790:70493" data-name="likes">
                                <div className="content-stretch flex gap-px items-center relative shrink-0" data-node-id="6790:70495" data-name="Like">
                                  <div className="relative shrink-0 size-[18px]" data-node-id="6790:70496" data-name="Z_Deprecated_a971c2ae_39a3_Icon/Heart_Small">
                                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgZDeprecatedA971C2Ae39A3IconHeartSmall} />
                                  </div>
                                  <div className="flex flex-col font-semibold [font-family:var(--tiktok-sans)] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--ui\/image-overlay\/white,white)] whitespace-nowrap" data-node-id="6790:70498">
                                    <p className="leading-[1.3]">7.3K</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Group2053139691 className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[28px] top-1/2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] not-italic relative shrink-0 text-[16px] text-[color:var(--ui\/text\/1,black)] w-full" data-node-id="6790:70550">
                  Would you like to explore her music evolution, business strategies, or cultural impact further?
                </p>
              </div>
              <p className="relative w-[min-content] min-w-full shrink-0 text-[0px] leading-[0] not-italic text-[color:var(--ui\/text\/1,black)]" data-node-id="6790:70551">
                <span className="font-semibold [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">Remember:</span>
                <span className="font-normal [font-family:var(--tiktok-sans)] leading-[1.5] text-[16px]">{` Her lack of interest says nothing about your worth. Healing takes time, but you will get there.`}</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-node-id="6790:70552">
              <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-node-id="I6790:70552;485:14809">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I6790:70552;485:14810" data-name="空心点赞">
                  <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="I6790:70552;485:14811" data-name="Icon/Thumbs_Up">
                    <div className="absolute inset-[3.13%_4.03%_7.68%_4.12%]" data-node-id="I6790:70552;485:14811;177114:2498" data-name="thumbs_up">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThumbsUp} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I6790:70552;485:14812" data-name="空心点踩">
                  <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="I6790:70552;485:14813" data-name="Icon/Thumbs_Down">
                    <div className="absolute inset-[7.67%_4.12%_3.13%_4.03%]" data-node-id="I6790:70552;485:14813;177114:2503" data-name="thumbs_down">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThumbsDown} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I6790:70552;485:14814">
                  <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="I6790:70552;485:14815" data-name="Icon/Arrow_Turn_Up_Right">
                    <div className="absolute inset-[6.25%_4.17%_7.29%_2.08%]" data-node-id="I6790:70552;485:14815;141459:2473" data-name="arrow_turn_up_right">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowTurnUpRight} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I6790:70552;485:14816">
                  <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="I6790:70552;485:14817" data-name="Icon/Doc_On_Doc">
                    <div className="absolute inset-[8.33%_8.33%_8.34%_8.33%]" data-node-id="I6790:70552;485:14817;217923:2652" data-name="doc_on_doc">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocOnDoc} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 h-[118px] w-full shrink-0 overflow-visible" data-node-id="6790:74847">
          {/* 6790:74847 — 输入区顶 20pt 渐变蒙层：底边贴底栏上沿，向上盖住滚动区底部（与稿一致） */}
          <div
            aria-hidden
            data-name="Input top gradient mask"
            className="pointer-events-none absolute inset-x-0 top-0 z-[11] -translate-y-full bg-gradient-to-b from-transparent to-[var(--ui\/sheet\/flat-1,white)]"
            style={{ height: INPUT_TOP_GRADIENT_PT }}
          />
          <div className="absolute left-0 top-0 h-[20px] w-[390px]" data-node-id="6790:74848">
            <div className="absolute left-0 top-0 h-[20px] w-[390px]" data-node-id="6790:74849">
              <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgRectangle346243698} />
            </div>
          </div>
          <div className="absolute left-0 top-[84px] flex w-[390px] flex-col items-start overflow-clip bg-white" data-node-id="6790:74850">
            <div className="relative h-[34px] w-full shrink-0" data-node-id="6790:74851">
              <div className="absolute left-0 top-0 h-[34px] w-[390px] overflow-clip" data-node-id="6790:74852" data-name="System/Home Indicator">
                <div
                  className="-translate-x-1/2 absolute bottom-[8px] left-1/2 h-[5px] w-[140px] rounded-[999px] bg-[var(--ui\/text\/1,black)]"
                  data-node-id="I6790:74852;341:42959"
                  data-name="Grabber"
                />
              </div>
            </div>
          </div>
          <div
            className="absolute left-0 top-[20px] flex w-[390px] flex-col items-center justify-center bg-[var(--ui\/sheet\/flat-1,white)] px-[12px] py-[8px]"
            data-node-id="6790:74853"
            data-name="Input Bar"
          >
            <div className="content-stretch relative flex w-full shrink-0 items-center justify-center gap-[8px]" data-node-id="6790:74854">
              <div
                className="content-stretch relative flex size-[36px] shrink-0 items-center justify-center gap-[12px] rounded-[200px] border-[0.5px] border-[var(--ui\/shape\/neutral-4,rgba(0,0,0,0.05))] border-solid bg-[var(--ui\/page\/flat-1,white)] p-[8px] shadow-[0px_1px_12px_0px_rgba(0,0,0,0.1)]"
                data-node-id="6790:74855"
                data-name="输入框操作按钮"
              >
                <div className="relative shrink-0 overflow-clip size-[20px]" data-node-id="6790:74860" data-name="Icon/Plus">
                  <div className="absolute inset-[12.5%]" data-node-id="I6790:74860;65743:4998" data-name="plus">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
                  </div>
                </div>
              </div>
              <div
                className="content-stretch relative flex min-h-px min-w-px flex-[1_0_0] items-center justify-end gap-[12px] rounded-[16px] border-[0.5px] border-[var(--ui\/shape\/neutral-4,rgba(0,0,0,0.05))] border-solid bg-[var(--ui\/page\/flat-1,white)] py-[8px] pl-[12px] pr-[8px] shadow-[0px_1px_12px_0px_rgba(0,0,0,0.1)]"
                data-node-id="6790:74861"
                data-name="Input"
              >
                <div className="content-stretch relative flex min-h-px min-w-px flex-[1_0_0] items-center" data-node-id="6790:74862" data-name="Text">
                  <div className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center leading-[0] not-italic font-normal [font-family:var(--tiktok-sans)] text-[16px] text-[color:var(--ui\/text\/placeholder,rgba(0,0,0,0.34))]" data-node-id="6790:74864">
                    <p className="leading-[1.3]">Ask anything...</p>
                  </div>
                </div>
                <div className="content-stretch relative flex size-[32px] shrink-0 items-center justify-center p-[4px]" data-node-id="6790:74868" data-name="Microphone">
                  <div className="relative shrink-0 overflow-clip size-[20px]" data-node-id="6790:74869" data-name="Icon/Microphone">
                    <div className="absolute inset-[4.17%_12.5%]" data-node-id="I6790:74869;100296:6136" data-name="microphone">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMicrophone} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <div className="absolute h-[47px] left-0 opacity-0 overflow-clip right-0 top-0" data-node-id="6790:70553" data-name="System Status Bar">
        <p className="-translate-x-1/2 absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[normal] left-[64px] text-[17px] text-[color:var(--ui\/text\/1,black)] text-center top-[calc(50%-7.5px)] tracking-[-0.34px] w-[58px]" data-node-id="I6790:70553;4715:1825" style={{ fontVariationSettings: "'wdth' 100" }}>
          8:00
        </p>
        <div className="-translate-y-1/2 absolute h-[12.798px] right-[84.7px] top-[calc(50%+2.1px)] w-[21.298px]" data-node-id="I6790:70553;4715:1826" data-name="Signal">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSignal1} />
        </div>
        <div className="-translate-y-1/2 absolute h-[13px] right-[60.32px] top-[calc(50%+2px)] w-[17.68px]" data-node-id="I6790:70553;4715:1832" data-name="Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgConnection1} />
        </div>
        <div className="-translate-y-1/2 absolute h-[14px] right-[25.57px] top-[calc(50%+2.5px)] w-[29.432px]" data-node-id="I6790:70553;4715:1837" data-name="Battery">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery1} />
        </div>
      </div>
      <div className="absolute bg-[var(--ui\/page\/flat-1,white)] content-stretch flex flex-col items-center left-0 opacity-0 top-[47px] w-[390px]" data-node-id="6790:70554" data-name="Navigation Bar">
        <div className="absolute inset-0 overflow-clip" data-node-id="6790:70555" data-name="_Nav Bar Background">
          <div className="absolute bg-[var(--ui\/page\/flat-1,white)] inset-0" data-node-id="I6790:70555;214667:141916" data-name="Background Color" />
          <Separator className="absolute bottom-0 content-stretch flex items-center justify-center left-0 overflow-clip right-0" />
        </div>
        <div className="content-stretch flex items-start justify-between px-[8px] py-[4px] relative shrink-0 w-full" data-node-id="6790:70556" data-name="Nav Bar Area">
          <div className="content-stretch flex h-[44px] items-center pr-[12px] relative shrink-0" data-node-id="6790:70557" data-name="_Nav Start/Align Center/Back + Avatar (Align Start Only)">
            <div className="flex flex-row items-center self-stretch">
              <div className="content-stretch flex h-full items-center mr-[-12px] overflow-clip px-[8px] py-[10px] relative shrink-0 w-[47px]" data-node-id="6790:70558" data-name="Icon Wrapper">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="6790:70559" data-name="Item">
                  <div className="absolute inset-[24.34%_24.35%_24.35%_24.35%]" data-name="x_mark_small">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgXMarkSmall} />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="content-stretch flex h-full items-center mr-[-12px] px-[8px] relative shrink-0" data-node-id="6790:70560" data-name="Avatar Wrapper">
                <div className="relative shrink-0 size-[32px]" data-node-id="6790:70561" data-name="Icon_Bitmap/Tako">
                  <div className="-translate-x-1/2 absolute aspect-[192/192] bottom-0 left-1/2 top-0" data-node-id="I6790:70561;304078:1933" data-name="image 6346085">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346085} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col h-[44px] items-start justify-center min-h-px min-w-px py-[8px] relative" data-node-id="6790:70562" data-name="Title Area">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="6790:70563" data-name="Title Container">
              <div className="flex flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-[17px] font-bold not-italic leading-[0] text-[color:var(--ui\/text\/1,black)] [font-family:var(--tiktok-text)] relative shrink-0" data-node-id="6790:70565">
                <p className="leading-[1.3] overflow-hidden text-ellipsis">TikTok Tako</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center relative shrink-0" data-node-id="6790:70567" data-name="_Nav End/Align Start">
            <div className="content-stretch flex h-[44px] items-center overflow-clip px-[8px] py-[10px] relative shrink-0 w-[40px]" data-node-id="I6790:70567;214667:141836" data-name="Icon Wrapper">
              <div className="relative shrink-0 size-[24px]" data-node-id="I6790:70567;214667:141837" data-name="Item">
                <div className="absolute inset-[4.06%_9.25%_8.54%_4.11%]" data-node-id="I6790:70567;214667:141837;17216:66781" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="content-stretch flex h-full items-center overflow-clip px-[8px] py-[10px] relative shrink-0 w-[40px]" data-node-id="I6790:70567;214667:141838" data-name="Icon Wrapper">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I6790:70567;214667:141839" data-name="Item">
                  <div className="absolute inset-[8.33%]" data-node-id="I6790:70567;214667:141839;134157:6544" data-name="pen_on_paper">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPenOnPaper} />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="content-stretch flex h-full items-center overflow-clip px-[8px] py-[10px] relative shrink-0 w-[40px]" data-node-id="I6790:70567;214667:141840" data-name="Icon Wrapper">
                <div
                  className="flex size-[24px] flex-col items-center justify-center gap-[3px]"
                  data-node-id="I6790:70567;214667:141841"
                  data-name="Item"
                >
                  <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                  <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                  <span className="h-[2px] w-[14px] rounded-full bg-[color:var(--ui\/text\/1,black)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[390px]" data-node-id="6790:70568">
        <div className="absolute h-[34px] left-0 overflow-clip top-0 w-[390px]" data-node-id="6790:70569" data-name="System/Home Indicator">
          <div className="-translate-x-1/2 absolute bg-[var(--ui\/text\/1,black)] bottom-[8px] h-[5px] left-1/2 rounded-[999px] w-[140px]" data-node-id="I6790:70569;341:42959" data-name="Grabber" />
        </div>
      </div>
    </div>
  );
}